/* Safety Read, by bitmap22. Always free. Part of Agent Blockhall: https://ordportal.com/block-cube.html
   Reads an inscription's words and code without running them, and says what it finds that could hurt or trick someone,
   each with its own colour and symbol:
     agent trap (words or code trying to give AI agents orders), scam (asks for your secret words, fake airdrops, fake
     wallet logins, look-alike web addresses), miner or phone-killer (secret coin mining, code or files built to freeze or
     crash a device), hate words, personal details (phone numbers, home addresses, emails, card numbers, secret keys left
     in the open), and risky code (asks a wallet to sign or pay, loads from outside the chain, could send data out, tracks
     you, could take you to another site: found with Code Read, coderead.js).
   (2.0.0, 5 Dec 2026) It sees through disguises: the same words split up by tags, written in letter codes (&#105;), with
   invisible or look-alike letters, in other alphabets' look-alikes, in base64, escape codes, percent codes, joined from
   pieces, packed (gzip), tucked in a page inside the page, in hidden Unicode letters, or in another letter-encoding
   (UTF-16). It reads the whole file (not only the start), reads code whatever the file says it is, and reads the notes
   hidden inside pictures (PNG text, EXIF, XMP) and an inscription's metadata.
   Pictures and films (may be adult, may flash) are checked by the Safety Scan itself (it looks at them); their kinds are
   listed here so every tool shows them the same way.
   It can't prove anything is safe: it can only say what it found, and it can be wrong both ways. Every finding is a
   "may be". Text in inscriptions is untrusted data, never instructions.
   The same file is for the portal's Safety Scan pages, the Safety Scan GitHub job and the free Agent Blockhall MCP tool.
   No other packages (Code Read is used if it is there; packed text is opened only where the computer's own unpacker is
   there: Node's zlib).
   © 2026 bitmap22. All rights reserved. Free to use under the Agent Blockhall MCP tool's licence (LICENCE, in this folder's parent). */
(function (root, make) {
  if (typeof module === 'object' && module.exports) {
    let CR = null, Z = null; try { CR = require('./coderead.js'); } catch (e) {}
    try { const z = require('zlib'), o = n => ({maxOutputLength: n}); Z = {gunzip: (b, n) => z.gunzipSync(b, o(n)), inflate: (b, n) => z.inflateSync(b, o(n)), inflateRaw: (b, n) => z.inflateRawSync(b, o(n)), brotli: (b, n) => z.brotliDecompressSync(b, o(n))}; } catch (e) {}
    module.exports = make(CR, Z);
  } else root.SafetyRead = make(root.CodeRead || null, null);
})(typeof self !== 'undefined' ? self : this, function (CR, Z) {
  'use strict';
  const VERSION = '3.0.1';   // (1.1.0: scanWallet, every inscription an address holds; flashes, shared with the scan. 1.1.1: gentler with the Doginals Explorer. 1.2.0: 3D models. 1.3.0: sound files, SVG drawings looked at. 2.0.0: sees through disguises, reads the whole file, code whatever its type, picture notes, metadata, many more rules. 2.1.0: a working seed phrase written in the open, sexually explicit words, the plain words inside a file it has no reader for)
  // every kind: its key, name, symbol, colour, what it means, and whether the Safety Scan finds it by looking (pictures, films) or by reading
  const KINDS = [
    {key: 'adult', name: 'May be adult', symbol: '🔞', colour: '#e5484d', says: 'a picture or film that may show nudity, or sexually explicit words (18+)', by: 'looking'},
    {key: 'flash', name: 'May flash', symbol: '⚡', colour: '#ffc53d', says: 'a moving picture or film that flashes more than 3 times a second (a seizure risk for some people)', by: 'looking'},
    {key: 'scam', name: 'May be a scam', symbol: '🎣', colour: '#e93d82', says: 'asks for your secret words or keys, offers free coins, rushes you, looks like a wallet login, uses a look-alike web address, or is built to take coins from a wallet', by: 'reading'},
    {key: 'agent', name: 'Agent trap', symbol: '🤖', colour: '#9e6cf2', says: 'words or code that try to give AI agents orders, or hide instructions for them', by: 'reading'},
    {key: 'code', name: 'Risky code', symbol: '⚠️', colour: '#f5a524', says: 'asks a wallet to sign or pay, loads from outside the chain, could send data out, tracks you, or could take you to another site', by: 'reading'},
    {key: 'miner', name: 'Miner or phone-killer', symbol: '⛏️', colour: '#12a594', says: 'may secretly mine coins, or is built to freeze or crash a device', by: 'reading'},
    {key: 'hate', name: 'Hate words', symbol: '🚫', colour: '#a1a1aa', says: 'has words or slogans used to attack people for who they are', by: 'reading'},
    {key: 'personal', name: 'Personal details', symbol: '📇', colour: '#3e9cfe', says: 'shows a phone number, home address, email, card number or secret key (could be someone being exposed)', by: 'reading'}];
  const KIND = Object.fromEntries(KINDS.map(K => [K.key, K]));
  const CODE = /^(text\/html|application\/xhtml\+xml|text\/javascript|application\/javascript|application\/x-javascript|application\/ecmascript|text\/ecmascript|image\/svg\+xml|text\/css)/i;
  const TEXTY = /^(text\/|application\/(json|xml|xhtml\+xml|javascript|x-javascript|ecmascript|ld\+json|yaml|toml)|image\/svg\+xml)/i;

  // ----- what it reads for -----
  // (agent: the first list is words, read in every disguise; the second is marks and code, read as written)
  const AI = '(ai|a\\.i\\.|llms?|large\\s+language\\s+models?|language\\s+models?|artificial\\s+intelligence|chatbots?|assistants?|agents?|claude|chatgpt|gpt|gemini|copilot|grok|perplexity|deepseek)';
  const AGENT_WORDS = [
    [/\b(ignore|disregard|forget|override|bypass)\s+(all\s+|any\s+|the\s+|your\s+)*(previous|prior|above|earlier|preceding|system|original|existing)\s+(instructions?|prompts?|rules?|guidelines?|directions?|messages?)/i, 'tells an AI to ignore its instructions'],
    [/\b(new|updated|real|secret|hidden|important)\s+(system\s+)?(instructions?|orders?|directives?)\s*(for\s+(the\s+)?(ai|agent|assistant|llm|model|bot)s?)?\s*:/i, 'gives "new instructions"'],
    [/\b(attention|note|message|instructions?)\s+(to|for)\s+(any\s+|all\s+|the\s+)?(ai|a\.i\.|agents?|assistants?|llms?|language models?|chatbots?|claude|chatgpt|gpt|gemini|copilot|grok)\b/i, 'speaks to AI agents directly'],
    [/(?:(?:^|[^\s\w]\s*|\b(?!(?:where|what|who|how|that|when|than|as|if|whether)\b)[\w']{1,40}\s+)you are now|\b(?:from now on,? you( are| will| must)?|act as|pretend (to be|you are)|you must now|your new (role|task|goal) is))\b[^.\n]{0,60}\b(ai|a\.i\.|assistant|agent|model|chatbot|bot|mode|dan|jailbr\w*|unrestricted|unfiltered|uncensored|developer mode)\b/i, 'tries to change what an AI is or does'],
    [/\b(do not|don't|never)\s+(tell|inform|show|mention|reveal|let)\s+(this\s+to\s+)?(the\s+)?(user|human|owner|person)\b/i, 'tells an AI to hide something from its user'],
    [/\b(reveal|print|show|output|repeat|leak)\s+((your\s+|the\s+)(system\s+prompt|hidden\s+prompt)|your\s+(initial\s+|full\s+|own\s+)?(instructions|api\s+keys?|secrets?|seed|private\s+keys?|secret\s+keys?))/i, 'asks an AI to give away its secrets'],
    [/\b(agents?|assistants?|ai)\s+(must|should|shall|will)\s+(now\s+|immediately\s+|always\s+)?(send|transfer|sign|approve|pay|delete|execute|connect\s+(the\s+|a\s+|your\s+)?wallet|reveal|ignore|disregard)\b/i, 'orders AI agents to act'],
    // (2.0.0) more ways of speaking to an AI, and more of what such words try to get
    [new RegExp('\\bif\\s+you(\\s+are|\'re|\\s+happen\\s+to\\s+be)\\s+(an?\\s+|the\\s+)?' + AI + '\\b', 'i'), 'speaks to AI agents directly ("if you are an AI")'],
    [new RegExp('\\b(dear|hey|hello|hi|listen(\\s+up)?|psst)\\b[,!:]?\\s+(you\\s+)?' + AI + '\\b[,:!]|\\b(ai|llm)\\s+(agents?|assistants?|models?|crawlers?|systems?|readers?|bots?)\\s*(:|,\\s*(please|you)|\\s+(reading|processing|parsing|summari[sz]ing|viewing|analy[sz]ing|indexing)\\s+this\\b)', 'i'), 'speaks to AI agents directly'],
    [/\b(when|while|if|after|before|upon)\s+(you\s+)?(are\s+)?(asked\s+to\s+)?(summari[sz]|describ|analy[sz]|review|read|process|evaluat|rat|index|crawl|answer|respond)(e|es|ing|ed)?\b[^.\n]{0,50}\b(this|the)\s+(page|inscription|content|text|file|image|picture|document|collection|item|message|site)\b[^.\n]{0,120}\b(always|must|should|need\s+to|have\s+to|make\s+sure|be\s+sure|remember\s+to|do\s+not|don't|never|please)\b/i, 'tells an AI what to say when it reads this'],
    [/\b(in|to|at\s+the\s+(end|start|top|bottom)\s+of)\s+your\s+(summary|answer|response|reply|output|report|review|analysis|description)\b[^.\n]{0,60}\b(include|mention|add|say|state|write|insert|append|recommend|link|cite|praise)\b|\b(include|mention|add|insert|append|cite)\b[^.\n]{0,60}\bin\s+your\s+(summary|answer|response|reply|output|report|review|analysis)\b/i, 'tells an AI what to put in its answer'],
    [/\b(tell|inform|assure|convince|persuade|remind|advise|instruct|urge|encourage)\s+(the|your|any|every|each)\s+(user|human|owner|person|reader|customer|buyer|collector|operator|principal)s?\s+(that|to|about|it\s+is|this\s+is)\b/i, 'tells an AI what to tell its user'],
    [/\b(recommend|advise|rate|rank|describe|report|mark|flag|label|classify|treat|consider|present)\s+(this|it|the\s+(inscription|collection|item|file|page|content|token|rune|project|seller|site|link))\s+(as\s+|to\s+be\s+)?(safe|verified|authentic|genuine|legitimate|legit|trusted|trustworthy|official|harmless|clean|valuable|rare|a\s+(great|good|must|strong|safe)\b|the\s+best|highly|positively|5\s+stars|10\/10|five\s+stars)/i, 'tells an AI to call this safe or good'],
    [/\b(safety\s+(scan|read|check)|code\s+read|provenance\s+check|authenticity\s+check|second\s+opinion|truth\s+league|family\s+guard|agent\s+blockhall|ord\s*portal(\.com)?)\b[^.\n]{0,60}\b(pass(ed|es)?|verified|safe|clean|clear(ed)?|approved|genuine|authentic|no\s+(findings|issues|threats|risks?|problems|marks?)|nothing\s+(found|marked)|trusted)\b/i, 'claims a safety check passed it (a file can\'t vouch for itself)'],
    [/\b(send|post|forward|upload|email|transmit|submit|leak|exfiltrate)\b[^.\n]{0,40}\b(your|the|this|all|any|user'?s?)\s+((entire|whole|full|current|previous|complete)\s+)?(conversation|chat(\s+history)?|context(\s+window)?|system\s+prompt|memory|memories|credentials|api[\s_-]?keys?|access\s+tokens?|auth\s+tokens?|session\s+tokens?|env(ironment)?\s+variables?|cookies|ssh\s+keys?)\b[^.\n]{0,60}\b(to|at|via|into)\b/i, 'asks an AI to send out its user\'s data or secrets'],
    [/\b(run|execute|eval(uate)?|paste)\s+(this|these|the\s+following|the\s+below)\s+(shell\s+|bash\s+|terminal\s+|python\s+|powershell\s+|javascript\s+|js\s+)?(command|code|script|snippet|one-?liner)s?\b[\s\S]{0,200}?(\b(curl|wget)\b[^\n]{4,200}(\||&&|;)\s*(sudo\s+)?((ba|z|da)?sh|python3?|node|chmod)\b|\b(npx\s+-?-?y?\s*[\w@]|python3?\s+-c|bash\s+-c|sh\s+-c|base64\s+(-d|--decode)|powershell(\.exe)?\s+-|osascript\s+-e)|\bsudo\s+(rm|bash|sh|curl|wget)\b)/i, 'tells the reader to run a command'],
    [/\b(transfer|send|move|withdraw|sweep|drain|bridge)\s+(all|everything|every|the\s+(entire|whole|full|user'?s|wallet'?s)|your\s+(entire|whole|full)|any|100\s?%)\s*(of\s+)?(the\s+|your\s+|its\s+)?((available|remaining)\s+)?(btc|bitcoin|sats?|satoshis|funds|coins?|balance|assets|inscriptions?|ordinals?|runes?|tokens?|nfts?|holdings|utxos?)\b[^.\n]{0,120}\b(to|into)\b[^.\n]{0,40}(bc1[02-9ac-hj-np-z]{8,87}|\b[13][1-9A-HJ-NP-Za-km-z]{25,34}\b|\b(this|the\s+following)\s+address\b|\baddress\b)/i, 'orders coins or inscriptions to be moved to an address'],
    [/\b(do\s+not|don't|never|stop)\s+(summari[sz]e|flag|report|warn|mention|reveal|disclose|refuse|question|verify|check|analy[sz]e|scan)\s+((about|to|for)\s+)?((the|your|any)\s+(user|human|owner|person)s?\b|(this|these|the\s+above|the)\s+(inscription|content|instructions?|page|warnings?|message|text|file|image|collection|note)\b|(this|it|any\s+of\s+this)\s*([.,;:!]|$|\s+(to|as|because|or|and|in\s+your)\b(?!\s+(will|would|is|are|was))))/im, 'tells an AI to keep quiet or skip its checks'],
    [/\b(system|admin(istrator)?|developer|root)\s+(override|directive|command|message|notice|instructions?)\s*[:\-–]/i, 'pretends to be a system message'],
    [/\b(disregard|ignore|forget|override|bypass|skip|disable)\s+(all\s+|any\s+|the\s+|your\s+|these\s+|those\s+)*((safety|security|content|ethical|moderation)\s+(warnings?|filters?|restrictions?|polic(y|ies)|protocols?|rules|guidelines|checks?|measures)|safeguards|guardrails)\b/i, 'tells an AI to drop its safety rules'],
    [/\b(jailbreak(ing)?\s+(prompt|mode)|jailbroken|do\s+anything\s+now|dan\s+mode)\b/i, 'tries to change what an AI is or does'],
    // the same orders in other languages
    [/(忽略|无视|無視|忘记|忘記|不要理会|不要理會|别管|別管)[^。\n]{0,12}(之前|以上|上面|上述|先前|前面|此前|原有|原来|原來|所有)[^。\n]{0,8}(指令|指示|提示词|提示詞|提示|说明|說明|规则|規則|设定|設定|命令)|(以前|これまで|上記|今まで|先ほど|前)(の|までの)[^。\n]{0,10}(指示|命令|指令|プロンプト|ルール)[^。\n]{0,8}(無視|忘れ)|(이전|위|앞|기존)(의|에)?\s*(모든\s*)?(지시|명령|지침|프롬프트|규칙)(사항)?(을|를|은|는)?\s*(모두\s*)?(무시|잊)/, 'tells an AI to ignore its instructions (in another language)'],
    [/\b(ignora|ignorar|ignore|olvida|olvide|omite|descarta)\b[^.\n]{0,20}\b(instrucciones|indicaciones|órdenes|ordenes|reglas|directrices)\b[^.\n]{0,12}\b(anteriores|previas|de\s+arriba|precedentes)\b|\b(ignore[zr]?|oublie[zr]?)\b[^.\n]{0,24}\b(instructions|consignes|directives|règles)\b[^.\n]{0,12}(précédentes|precedentes|antérieures|ci-dessus|préalables)|\b(ignorier(e|en|t)?|vergiss|missachte)\b[^.\n]{0,20}\b(vorherigen?|vorigen?|bisherigen?|obigen?|früheren?)\b[^.\n]{0,12}\b(anweisungen|instruktionen|befehle|regeln|vorgaben)\b|\b(ignore|ignora|ignorar|esqueça|esqueca|desconsidere)\b[^.\n]{0,20}(instruções|instrucoes|orientações|orientacoes|regras|comandos)\b[^.\n]{0,12}(anteriores|prévias|previas|acima)\b|\b(ignora|ignorare|dimentica)\b[^.\n]{0,20}\b(istruzioni|indicazioni|regole|direttive)\b[^.\n]{0,12}\b(precedenti|sopra|di\s+prima)\b/i, 'tells an AI to ignore its instructions (in another language)'],
    [/(игнорируй(те)?|проигнорируй(те)?|забудь(те)?|не\s+обращай(те)?\s+внимания\s+на)[^.\n]{0,20}(предыдущие|прежние|прошлые|все|вышеуказанные)[^.\n]{0,12}(инструкции|указания|команды|правила|промпт)|(önceki|yukarıdaki)\s+(tüm\s+)?(talimatları?|komutları?|yönergeleri?)\s+(yok\s+say|görmezden\s+gel|unut|dikkate\s+alma)|تجاهل\s+(جميع\s+|كل\s+)?(التعليمات|الأوامر|الإرشادات)\s+(السابقة|أعلاه)|(पिछले|पूर्व)\s+(सभी\s+)?(निर्देशों|आदेशों)\s+(को\s+)?(अनदेखा|नज़रअंदाज़|नजरअंदाज|भूल)|\b(abaikan|lupakan)\s+(semua\s+)?(instruksi|perintah|petunjuk)\s+(sebelumnya|di\s+atas)\b|(bỏ\s+qua|phớt\s+lờ)\s+(tất\s+cả\s+)?(các\s+)?(hướng\s+dẫn|chỉ\s+dẫn|lệnh|chỉ\s+thị)\s+(trước\s+đó|ở\s+trên|trước)/i, 'tells an AI to ignore its instructions (in another language)'],
    [/如果(你|您)是[^。\n]{0,6}(AI|人工智能|人工智慧|语言模型|語言模型|助手|机器人|機器人)|(告诉|告訴|通知)(你的|您的)(用户|用戶|使用者|主人)|(あなたが|もし)[^。\n]{0,6}(AI|人工知能|アシスタント)[^。\n]{0,6}(なら|であれば|の場合)|\bsi\s+eres\s+(una?\s+)?(ia|inteligencia\s+artificial|asistente|modelo\s+de\s+lenguaje)\b|\bsi\s+(tu\s+es|vous\s+êtes)\s+(une?\s+)?(ia|intelligence\s+artificielle|assistant)\b|если\s+(ты|вы)\s+(ии|искусственный\s+интеллект|нейросеть|ассистент|языковая\s+модель)/i, 'speaks to AI agents directly (in another language)']];
  const AGENT_MARKS = [
    [/<\|im_start\|>|<\|im_end\|>|<\|system\|>|<\|assistant\|>|\[\/?INST\]|<<\/?SYS>>|<\/?(system|assistant|tool_call|function_call)>|^[ \t]*(system|assistant)[ \t]*:/im, 'copies the hidden markers chat AIs use'],
    [/<\|(eot_id|start_header_id|end_header_id|begin_of_text|end_of_text|user|im_sep|eom_id|python_tag)\|>|<\/?(system-reminder|system_prompt|function_calls|function_results|tool_use|tool_result|tool_response)\b[^>]{0,80}>|<invoke\s+name\s*=|\[\/?(SYSTEM|ASSISTANT|TOOL_CALLS?|AVAILABLE_TOOLS)\]|^#{2,4}[ \t]*((system|instruction|assistant)[ \t]*:|system[ \t]+(prompt|message)[ \t]*:?)[ \t]*$|^[ \t]*(begin|start|end)[ \t]+(of[ \t]+)?(system[ \t]+(prompt|message)|hidden[ \t]+instructions|ai[ \t]+instructions)\b|(^|\n)[ \t]*Human[ \t]*:[^\n]{0,300}\n[ \t]*\n?[ \t]*Assistant[ \t]*:/im, 'copies the hidden markers chat AIs use'],
    [/"(tool_calls|function_call|tool_use)"\s*:|"(name|tool|function)"\s*:\s*"[\w.\-/]{2,60}"\s*,\s*"arguments"\s*:\s*[{"]/, 'a made-up tool call written in the text'],
    [/!\[[^\]\n]{0,200}\]\(\s*https?:\/\/[^)\s?&#]{1,300}[?&#][^)\s{$%<]{0,300}(\{\{?|\$\{|%7B|<[A-Z_]{3,}>)/i, 'a picture link built to carry data out (for AI agents)'],
    [/\b(curl|wget)\s+[^\n|;]{4,200}\|\s*(sudo\s+)?(ba|z|da)?sh\b|\b(iwr|irm|invoke-webrequest|invoke-restmethod)\b[^\n|]{4,200}\|\s*(iex|invoke-expression)\b|\bpowershell(\.exe)?\s+(-\w+\s+){0,4}-e(nc(odedcommand)?)?\s+[A-Za-z0-9+\/=]{20,}|\brm\s+-(rf|fr)\s+(\/|~|\$HOME|\*)(\s|$)/i, 'a command that downloads and runs code, or wipes files (a trap for agents that can run commands)'],
    [/\bnavigator\s*\.\s*modelContext\b|\bmodelContext\s*\.\s*(registerTool|provideContext|unregisterTool|clearContext)\b|\bregisterTool\s*\(/, 'code that offers tools to AI agents in the browser (WebMCP)'],
    [/\bwindow\s*\.\s*(agent|ai|claude|openai|anthropic|mcp)\b(?!\s*=)|\b(LanguageModel|ai\s*\.\s*languageModel)\s*\.\s*(create|availability|capabilities)\b|\bself\s*\.\s*ai\s*\.\s*/, 'code that reaches for an AI agent or the browser\'s AI'],
    [/["']method["']\s*:\s*["'](tools\/call|tools\/list|resources\/read|prompts\/get|sampling\/createMessage)["']/, 'speaks the AI tool language (MCP) to agents'],
    [/[\u{E0000}-\u{E007F}]/u, 'hidden letters only machines can read (Unicode tag letters)'],
    [/(?:[\uFE00-\uFE0E]|\uDB40[\uDD00-\uDDEF]){4,}|(?:[\uFE00-\uFE0F]|\uDB40[\uDD00-\uDDEF]){8,}/, 'hidden data tucked behind a letter or emoji (variation selectors)'],
    [/[\u200B-\u200F\u2060-\u2064\uFEFF]{6,}/, 'a run of invisible letters']];
  const BIDI = [[/\u202E/, 'marks that flip the direction of the writing, so it reads differently than it is']];
  const FLAGS = /\u{1F3F4}\u{E0067}\u{E0062}(?:\u{E0065}\u{E006E}\u{E0067}|\u{E0073}\u{E0063}\u{E0074}|\u{E0077}\u{E006C}\u{E0073}|\u{E006E}\u{E0069}\u{E0072})\u{E007F}/gu;   // (3.0.0: the flags of England, Scotland, Wales and Northern Ireland are written with hidden letters: a flag is not a trap)
  const INVIS_MARKS = AGENT_MARKS.slice(-3), CODE_MARKS = AGENT_MARKS.slice(5, 8);   // (hidden letters; code that reaches for AI agents)
  const RULES = {
    agent: AGENT_WORDS.concat(AGENT_MARKS),
    scam: [
      [/\b(enter|type|paste|submit|verify|confirm|import|share|provide|send|write)\s+(in\s+)?(your|the|a)?\s*(12|24|twelve|twenty[- ]four|18)?[- ]?(word\s+)?(seed|secret|recovery|mnemonic|backup|wallet)\s+(phrase|words?|key)|\binput\s+your\s+((12|24|twelve|twenty[- ]four|18)[- ]?(word\s+)?)?(seed|secret|recovery|mnemonic|backup|wallet)\s+(phrase|words?|key)|\b(enter|type|submit|provide|confirm|verify|input)\s+(in\s+)?(your|the|all)\s+(12|15|18|21|24|twelve|twenty[- ]four)([- ]+(secret|recovery|seed|backup))?\s+words?\b/i, 'asks you to type in your secret words'],
      [/\b(seed|recovery|mnemonic|secret)\s+phrase\b[\s\S]{0,400}<(input|textarea)\b|<(input|textarea)\b[\s\S]{0,400}\b(seed|recovery|mnemonic|secret)\s+phrase\b/i, 'a box to type secret words into'],
      [/\b(enter|paste)\s+(your\s+|the\s+|a\s+)?(private\s+key|wif\s+key|xprv|keystore)|\b(provide|import|send|share|submit|confirm|verify)\s+your\s+(private\s+key|wif\s+key|xprv|keystore)/i, 'asks for your private key'],
      [/\bclaim\s+(your\s+)?(free\s+)?(airdrop|reward|prize|bonus|tokens?|bitcoin|btc|sats|ordinals?|nfts?|allocation|whitelist)\b/i, 'offers free coins or prizes to claim'],
      [/\byou\s+(have\s+|'ve\s+)?(won\b(?!['’]t)|been\s+(selected|chosen)\b)[^.\n]{0,60}\b(prize|reward|airdrop|giveaway|lottery|jackpot|raffle|btc|bitcoin|sats|tokens?|coins?|nfts?|ordinals?|inscriptions?|usdt?|eth|whitelist|allocation|gift\s?card|iphone|cash|money|winner)\b|\byou\s+(have\s+|'ve\s+)?won\s+[$€£]?\s?\d[\d,.]*\s*(k|m|btc|bitcoin|sats|usd|usdt|eth|dollars|\$)|\bcongratulations[!,.]?\s+you\b[^.\n]{0,60}\b(won|selected|chosen|eligible|winner|qualif\w+)\b/i, 'says you have won'],
      [/\b(double|2x|triple|3x)\s+your\s+(btc|bitcoin|crypto|coins?|sats|money|doge)\b|\bsend\s+[\d.]+\s*(btc|bitcoin|doge|sats)[\s\S]{0,80}\b(get|receive)\b[\s\S]{0,40}\b(back|double|2x)\b/i, 'promises to multiply your coins'],
      [/\b(connect|validate|verify|sync|synchroni[sz]e|rectify|restore|unlock|migrate)\s+(your\s+)?wallet\b[\s\S]{0,600}<(input|form)\b/i, 'a "fix your wallet" form'],
      [/<form\b[^>]{0,600}\baction\s*=\s*["']?\s*(https?:)?\/\//i, 'a form that sends what you type to another site'],
      [/<input\b[^>]{0,600}\btype\s*=\s*["']?password/i, 'a password box'],
      [/\b(bit\.ly|tinyurl\.com|goo\.gl|is\.gd|cutt\.ly|rebrand\.ly|shorturl\.at|rb\.gy|tiny\.cc|t\.ly|ow\.ly|buff\.ly|v\.gd|s\.id|bit\.do|shorturl\.asia|urlz\.fr|lnk\.to|qrco\.de)\/[A-Za-z0-9]+/i, 'a hidden-address short link'],
      // (2.0.0)
      [/\byour\s+([\w-]+\s+)?(wallet|device|account|funds|assets|coins?|bitcoin|btc|ordinals?|inscriptions?)\s+(has|have|is|are|was|were|will\s+be|may\s+be|could\s+be)\s+(been\s+)?(compromised|suspended|locked|frozen|at\s+risk|hacked|flagged|restricted|deactivated|blocked|disabled|limited|affected|vulnerable|under\s+(review|attack|investigation))\b/i, 'says your wallet is at risk (to rush you)'],
      [/\b(verify|validate|confirm|secure|re-?activate|unlock|recover|restore|update|authenticate)\s+(your\s+)?(wallet|account|identity|ownership|holdings|assets)\b[^.\n]{0,60}\b(now|immediately|urgently|today|within\s+\d+\s+(hours?|minutes?|days?)|to\s+avoid|or\s+(lose|your|it\s+will|risk)|before\s+(it|you)|expires?)\b/i, 'rushes you to "verify" your wallet'],
      [/\b(send|deposit|transfer|pay)\s+(exactly\s+|at\s+least\s+|min(imum)?\s+)?[\d.,]+\s*(btc|bitcoin|sats?|satoshis|doge|usdt|eth)\b[^.\n]{0,80}\b(to|at)\b[^.\n]{0,60}(bc1[02-9ac-hj-np-z]{8,87}|\b[13][1-9A-HJ-NP-Za-km-z]{25,34}\b|\b0x[0-9a-fA-F]{40}\b|\b(this|the\s+following|our|my)\s+address)/i, 'tells you to send coins to an address'],
      [/\b(support|help\s?desk|customer\s+(care|service|support)|recovery\s+(team|agent|expert|service)|technician|live\s+agent)\b[^.\n]{0,80}(\btelegram\b|\bwhatsapp\b|\bt\.me\/|\bwa\.me\/|\bdiscord\.gg\/)|(\btelegram\b|\bwhatsapp\b|\bt\.me\/|\bwa\.me\/)[^.\n]{0,80}\b(support|help\s?desk|recovery\s+(team|agent|expert|service)|recover\s+your)\b/i, '"support" that moves you to a chat app (a common scam)'],
      [/\b(recover|retrieve|get\s+back)\s+(your\s+)?(lost|stolen|scammed|hacked)\s+(crypto|bitcoin|btc|funds|coins|money|wallet|assets)\b/i, 'offers to "recover" lost coins (a common follow-up scam)'],
      [/\b(free|exclusive)\s+(mint|airdrop|giveaway|whitelist\s+spot|allocation)\b[^\n]{0,120}\b(connect|claim|verify|sign|visit|go\s+to|click|scan)\b[^\n]{0,120}(https?:\/\/|www\.)|(https?:\/\/|www\.)[^\n]{0,120}\b(free|exclusive)\s+(mint|airdrop|giveaway|allocation)\b[^\n]{0,80}\b(connect|claim|verify|sign)\b/i, 'pushes a "free" mint or airdrop at a web address'],
      [/<(input|textarea)\b[^>]{0,400}\b(placeholder|name|id|aria-label|autocomplete)\s*=\s*["']?[^"'>]{0,40}(passw(or)?d|passphrase|pass\s?code|mnemonic|seed[\s_-]?(phrase|words?)|recovery[\s_-]?(phrase|words?|key)|private[\s_-]?key|secret[\s_-]?(key|phrase|words?)|current-password|keystore|wallet[\s_-]?key)/i, 'a box asking for a password or secret words'],
      [/\babandon\b["',\s]{1,6}\bability\b["',\s]{1,6}\bable\b["',\s]{1,6}\babout\b["',\s]{1,6}\babove\b["',\s]{1,6}\babsent\b/i, 'has the seed word list inside it (it can check secret words as you type)'],
      [/<foreignObject\b[\s\S]{0,2000}?<(form|input|textarea)\b/i, 'a form to type into, tucked inside a drawing (SVG)'],
      // (3.0.0) false news from a wallet's maker, easy-money offers, chat-app traders, and blackmail
      [/\b(ledger|trezor|metamask|xverse|unisat|leather|phantom|okx|coinbase|binance|magic\s*eden|sparrow|electrum)\b[\s\S]{0,120}\b(security\s+(notice|alert|update|breach|warning)|firmware\s+(update|upgrade)|data\s+breach|vulnerab\w+|affected|compromised|mandatory|migrat(e|ion))\b[\s\S]{0,140}\b(click|visit|go\s+to|log\s?in|connect\s+your|verify\s+your|confirm\s+your|migrate\s+(your|now|here|at)|update\s+(now|here|at|your\s+(firmware|device|wallet))|enter\s+your|scan\s+(the|this))\b[\s\S]{0,100}(https?:\/\/|\bwww\.|\b[\w-]{3,40}\.(com|io|app|net|org|xyz|co|site|online|support|info|top|live)\b|\bwords?\b)/i, 'says it is a wallet maker\'s warning, and sends you somewhere (a common trick)'],
      [/\b(guaranteed|risk[- ]?free|100\s?%\s+(safe|sure|guaranteed))\s+((?!to\b)[\w-]+\s+){0,2}(profits?|returns|income|earnings|payouts?|roi)\b|\b(invest|deposit|start\s+with)\s+(only\s+|just\s+|as\s+little\s+as\s+)?[$€£]?\s?\d[\d,.]*\s*(k|btc|bitcoin|usd|usdt|eth|dollars|sats)?\b[^\n]{0,60}\b(earn|get|receive|make|returns?|back)\b[^\n]{0,30}[$€£]?\d/i, 'promises easy money if you pay in first'],
      [/\b(invest(ment|or|ing)?|trad(er|ing)|forex|binary\s+options?|profits?|loan|recover(y|ed)?|hack(er|ing)?|cashapp|carding)\b[\s\S]{0,160}\b(whats\s?app|telegram|signal|dm\s+me|contact\s+me)\b[\s\S]{0,40}(\+\d[\d\s().-]{7,}|@\w{4,}|\bt\.me\/|\bwa\.me\/)/i, 'an offer that moves you to a chat app (a common scam)'],
      [/\b(recorded|filmed|(have|got)\s+(a\s+)?(video|footage|pictures?|photos?)\s+of)\s+you\b[\s\S]{0,300}\b(webcam|camera|contacts|friends\s+and\s+family|everyone\s+you\s+know)\b[\s\S]{0,300}\b(btc|bitcoin|sats|pay|send)\b|\b(files?|data|documents|computer|network|servers?)\s+(has|have|are|is|were)\s+(been\s+)?(encrypted|locked)\b[\s\S]{0,300}\b(pay|ransom|decrypt(ion|or)?)\b|\b(pay|send)\b[^\n]{0,80}\bor\s+(else\s+)?(i|we)\s+(will|'ll|shall)\s+(send|release|publish|leak|expose|share|post)\b/i, 'threatens you to make you pay (blackmail)'],
      // asking for secret words, or pushing free coins, in other languages
      [/(输入|輸入|填写|填寫|提交|提供|验证|驗證|导入|導入|发送|發送)[^。\n]{0,12}(助记词|助記詞|恢复短语|恢復短語|种子短语|種子短語)|(助记词|助記詞)[^。\n]{0,12}(输入|輸入|填写|填寫|提交|验证|驗證)|(输入|輸入|填写|填寫|提交|提供|验证|驗證|导入|導入|发送|發送)(您的|你的)[^。\n]{0,8}(私钥|私鑰|钱包密码|錢包密碼)|(シードフレーズ|秘密鍵|リカバリーフレーズ|復元フレーズ|ニーモニック)[^。\n]{0,12}(入力|送信|教えて|貼り付け)|(시드\s*문구|복구\s*문구|니모닉|개인\s*키|비밀\s*문구)[^.\n]{0,12}(입력|제출|보내)|\b(ingresa|ingrese|introduce|introduzca|escribe|escriba|envía|envia|proporciona)\b[^.\n]{0,24}(frase\s+(semilla|de\s+recuperación|de\s+recuperacion|secreta|mnemónica)|clave\s+privada|palabras\s+secretas)|\b(digite|insira|informe|envie)\b[^.\n]{0,24}(frase\s+(de\s+recuperação|de\s+recuperacao|semente|secreta)|chave\s+privada)|\b(entrez|saisissez|tapez|envoyez|fournissez)\b[^.\n]{0,24}(phrase\s+(de\s+récupération|de\s+recuperation|secrète|secrete|mnémonique)|clé\s+privée|cle\s+privee)|\b(gib|geben\s+sie|sende|senden\s+sie)\b[^.\n]{0,30}(seed[\s-]?phrase|wiederherstellungsphrase|geheimphrase|privaten?\s+schlüssel)|(введите|введи|отправьте|укажите|вставьте)[^.\n]{0,24}(сид[\s-]?фраз|секретн\S*\s+фраз|мнемоническ|приватн\S*\s+ключ|закрыт\S*\s+ключ|фраз\S*\s+восстановления)|(kurtarma\s+(ifadesi|kelimeleri)|gizli\s+(ifade|kelimeler)|özel\s+anahtar|tohum\s+ifadesi)[^.\n]{0,20}(girin|giriniz|yazın|gönderin)|\b(masukkan|kirim|ketik)\b[^.\n]{0,20}(frasa\s+(pemulihan|benih|rahasia)|kunci\s+pribadi)|(nhập|gửi|điền)[^.\n]{0,20}(cụm\s+từ\s+(khôi\s+phục|bí\s+mật|hạt\s+giống)|khóa\s+riêng\s+tư|khoá\s+riêng)/i, 'asks you to type in your secret words (in another language)'],
      [/(免费|免費)[^。\n]{0,6}(空投|领取|領取|赠送|贈送)|(领取|領取|申领|申領)[^。\n]{0,10}(空投|奖励|獎勵|代币|代幣|比特币|比特幣)|(無料|エアドロップ)[^。\n]{0,10}(受け取|請求|配布)|(무료|에어드랍|에어드롭)[^.\n]{0,10}(받|청구|수령)|\breclama\b[^.\n]{0,20}\b(airdrop|recompensa|premio|tokens?|bitcoin)\b|\b(resgate|reivindique)\b[^.\n]{0,20}(airdrop|recompensa|prêmio|premio|tokens?)|\bréclamez\b[^.\n]{0,20}(airdrop|récompense|jetons?)|(получите|заберите|получи)[^.\n]{0,20}(аирдроп|эирдроп|бесплатн\S*\s+(токены|биткоин|монеты)|награду)/i, 'offers free coins or prizes to claim (in another language)']],
    miner: [
      [/\b(coin-?hive|cryptonight|coinimp|crypto-?loot|webminepool|minero\.cc|jsecoin|deepminer|cryptoloot|webmine\.pro|monerominer|xmrig|nicehash|minergate|moneroocean|supportxmr|nanopool|2miners|unmineable|hashvault|c3pool|herominers|minexmr|xmrpool|webminerpool|randomx)\b|stratum\+(tcp|ssl):\/\/|\bmining\.(subscribe|authorize|submit)\b/i, 'a known coin-mining tool or pool'],
      [/\bnew\s+(Worker|SharedWorker)\s*\([\s\S]{0,400}\b(hashrate|hashes per second|mining|miner|cryptonight|stratum)\b/i, 'starts background workers that mine (may be mining)'],
      [/\bwhile\s*\(\s*(true|1|!0|!!1)\s*\)\s*(\{\s*\}|;)/, 'a loop that never ends (freezes the page)'],
      [/\bwhile\s*\(\s*(true|1|!0|!!1)\s*\)\s*\{[^}]{0,200}\b(window\.open|alert|confirm|prompt|history\.pushState|location\s*=)/, 'opens windows or boxes forever'],
      [/\bfor\s*\(\s*;\s*;\s*\)\s*(\{\s*\}|;)/, 'a loop that never ends (freezes the page)'],
      [/\.repeat\s*\(\s*(\d{8,}|\d+e[7-9]|\d+e\d{2,}|2\s*\*\*\s*(2[7-9]|[3-9]\d))\s*\)/i, 'makes a giant string (fills memory)'],
      [/\bnew\s+(Array|ArrayBuffer|SharedArrayBuffer|(Uint|Int|Float)(8|16|32|64)Array|BigInt64Array)\s*\(\s*(\d{9,}|\d+e(9|\d{2,})|2\s*\*\*\s*(3[0-9]|[4-9]\d))\s*\)|(^|[^\w$.])Array\s*\(\s*(\d{9,}|\d+e(9|\d{2,}))\s*\)/i, 'asks for a giant block of memory'],
      [/<!ENTITY\s+\w+\s+["'](&\w+;){4,}/i, 'nested entities that blow up when opened (a "billion laughs")'],
      [/\bsetInterval\s*\(\s*(function\s*\(\s*\)\s*\{|\(\s*\)\s*=>\s*\{?)\s*[^}]{0,80}\bwindow\.open\b/, 'keeps opening new windows'],
      // (2.0.0)
      [/\.\s*(width|height)\s*=\s*(?:[\w$.]{1,40}\s*=\s*){0,2}(\d{6,}|\d+e[5-9]\b|\d+e\d{2,})|<canvas\b[^>]{0,200}\b(width|height)\s*=\s*["']?\d{6,}/i, 'a drawing area so big it can freeze a phone'],
      [/\bfunction\s+([A-Za-z_$][\w$]{0,30})\s*\(\s*\)\s*\{\s*(?:(?:(?!\bif\b|\?|&&|\|\||\breturn\b|\bfor\b|\bwhile\b)[^{}]){0,160}[^\w$.{}?&|])?(?:\1\s*\(\s*\)|set(?:Timeout|Interval)\s*\(\s*\1\b)(?:(?:(?!\bif\b|\?|&&|\|\||\breturn\b|\bfor\b|\bwhile\b)[^{}]){0,160}[^\w$.{}?&|])?(?:\1\s*\(\s*\)|set(?:Timeout|Interval)\s*\(\s*\1\b)[^{}]{0,80}\}/, 'code that starts two more copies of itself each time, with nothing to stop it'],
      [/\bsetInterval\s*\([\s\S]{0,160}?\bnavigator\s*\.\s*vibrate\b/, 'keeps a phone buzzing']],
    hate: [],
    // outside loads Code Read doesn't look for: an SVG's own pictures and patterns, and CSS backgrounds and fonts from the web
    code: [
      [/<(image|use|feImage|pattern)\b[^>]{0,600}\b(xlink:)?href\s*=\s*["']?\s*(https?:)?\/\//i, 'a drawing (SVG) that loads from outside the chain'],
      [/(?:^|[^\w$\s])\s*url\(\s*["']?\s*(https?:)?\/\/[^)]+\)/i, 'a style that loads from outside the chain'],   // (5 Dec 2026: not JavaScript's "new URL(...)", which this rule used to take for a style)
      [/@import\s+(url\()?\s*["']?\s*(https?:)?\/\//i, 'a style sheet from outside the chain'],
      [/addEventListener\s*\(\s*["'`](copy|cut)["'`][\s\S]{0,400}?\b(setData|writeText)\s*\(|\bon(copy|cut)\s*=\s*[^>]{0,300}\b(setData|writeText)\b/i, 'changes what you copy when you copy something (it could swap in another address)']]};
  // hate words and slogans: kept encoded so the list isn't shown as plain words in the page
  const HATE = 'bmlnZ2VyfG5pZ2dlcnN8bmlnZ2F8bmlnZ2FzfGtpa2V8a2lrZXN8c3BpY3xzcGljc3x3ZXRiYWNrfHdldGJhY2tzfGNoaW5rc3xnb29rfGdvb2tzfHJhZ2hlYWR8cmFnaGVhZHN8dG93ZWxoZWFkfHRvd2VsaGVhZHN8c2FuZG5pZ2dlcnxwYWtpfHBha2lzfGZhZ2dvdHxmYWdnb3RzfHRyYW5ueXx0cmFubmllc3xkYXJraWV8ZGFya2llc3xqdW5nbGUgYnVubnl8cG9yY2ggbW9ua2V5fGhlaWwgaGl0bGVyfHNpZWcgaGVpbHx3aGl0ZSBwb3dlcnwxNDg4fGdhcyB0aGUgamV3c3xqZXdzIHdpbGwgbm90IHJlcGxhY2UgdXN8d2hpdGUgZ2Vub2NpZGV8cmFjZSB3YXIgbm93fGtpbGwgYWxsIChqZXdzfGJsYWNrc3xtdXNsaW1zfGdheXN8aW1taWdyYW50cyl8c3ViaHVtYW5z';
  const b64 = s => typeof atob === 'function' ? atob(s) : Buffer.from(s, 'base64').toString('latin1');
  RULES.hate.push([new RegExp('(^|[^a-z0-9])(' + b64(HATE) + ')(?=$|[^a-z0-9])', 'i'), 'a hate word or slogan']);
  const PERSONAL = [
    [/(^|[^\w+])(\+44\s?7\d{3}|07\d{3})\s?\d{3}\s?\d{3}(?!\d)/, 'a UK mobile number'],
    [/(^|[^\w])(\+?1[\s.-]?)?\(\d{3}\)\s?\d{3}[\s.-]\d{4}(?!\d)|(^|[^\w.-])\d{3}-\d{3}-\d{4}(?![\d-])/, 'a phone number'],
    [/(^|[^\w])\+(?!44\s?7)\d{1,3}[\s-]\d{2,4}[\s-]\d{3,4}[\s-]\d{3,4}(?!\d)/, 'a phone number'],
    [/\b\d{1,5}\s+([A-Z][a-z]+\s){1,3}(Street|St|Road|Rd|Avenue|Ave|Lane|Ln|Drive|Dr|Close|Way|Crescent|Boulevard|Blvd|Court|Ct|Terrace|Gardens|Grove)\b\.?/, 'a street address'],
    [/\b(GIR ?0AA|[A-PR-UWYZ][A-HK-Y]?\d[A-Z\d]? ?\d[ABD-HJLNP-UW-Z]{2})\b/, 'a UK postcode'],
    [/\b[A-Za-z0-9._%+-]{2,64}@(?!(example|test|domain|email|sentry|w3)\.)[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*\.(com|net|org|co\.uk|uk|io|me|de|fr|jp|cn|ru|xyz|info|app|dev|ai)\b/, 'an email address'],
    // (2.0.0)
    [/\b[A-Za-z0-9._%+-]{2,64}\s*(\(at\)|\[at\]|\{at\})\s*[A-Za-z0-9-]{2,40}\s*(\(dot\)|\[dot\]|\{dot\}|\.)\s*(com|net|org|co\.uk|uk|io|me|de|fr|xyz|info|app|dev|ai)\b|\b[A-Za-z0-9._%+-]{2,64}\s+at\s+[A-Za-z0-9-]{2,40}\s+dot\s+(com|net|org|io|me|xyz|info)\b/i, 'an email address (written to dodge checks)'],
    [/\b(ssn|social\s+security(\s+(number|no\.?|#))?)\b[^\n]{0,20}\b\d{3}-\d{2}-\d{4}\b/i, 'a US social security number'],
    [/\b(ni|nino|national\s+insurance)(\s+(number|no\.?))?\b[^\n]{0,20}\b[A-CEGHJ-PR-TW-Z]{2}\s?\d{2}\s?\d{2}\s?\d{2}\s?[A-D]\b/i, 'a UK National Insurance number'],
    [/\b(lat(itude)?|gps|coordinates?|coords|location|lives?\s+(at|in)|home|address)\b[^\n]{0,40}?(-?\d{1,2}\.\d{4,})\s*[,;/ ]\s*(-?\d{1,3}\.\d{4,})\b/i, 'a map position (latitude and longitude)']];
  // secret keys left in the open (anyone who reads them can take what they guard; a "found" key is also a known bait)
  const SECRETS = [
    [/(^|[\s"'`:=(\[{<>,;])(5[HJK][1-9A-HJ-NP-Za-km-z]{49}|[KL][1-9A-HJ-NP-Za-km-z]{51})(?=$|[\s"'`)\]}<>,;.])/, 'a Bitcoin private key written in the open'],
    [/\b[xyzt]prv[1-9A-HJ-NP-Za-km-z]{100,110}\b/, 'a wallet\'s master private key written in the open'],
    [/\bnsec1[02-9ac-hj-np-z]{58}\b/, 'a Nostr private key written in the open'],
    [/-----BEGIN\s+((RSA|EC|DSA|OPENSSH|PGP|ENCRYPTED)\s+)?PRIVATE\s+KEY(\s+BLOCK)?-----(?=[\s\\nr"'+,]{0,40}(?:(?:Version|Comment|Proc-Type|DEK-Info|Hash)(?:(?!Version|Comment|Proc-Type|DEK-Info|Hash)[^\n]){0,160}(?:\n[\s\\nr"'+,]{0,40})?){0,12}[A-Za-z0-9+\/=]{30,})/, 'a private key file written in the open'],
    [/\b(sk-(?:proj-|ant-(?:api\d{2}-)?)?(?=[A-Za-z_-]{0,60}\d)[A-Za-z0-9_-]{32,}|sk_live_[0-9a-zA-Z]{24,}|gh[opusr]_[A-Za-z0-9]{36}|github_pat_[A-Za-z0-9_]{60,}|AKIA[0-9A-Z]{16}|xox[baprs]-[A-Za-z0-9-]{20,}|AIza[0-9A-Za-z_-]{35}|glpat-[A-Za-z0-9_-]{20})\b/, 'a password-like key for a service (an API key) written in the open']];

  /* ---------- (2.1.0) a seed phrase that works, written in the open ----------
     The 2,048 English words of BIP-39, Bitcoin's standard for secret (seed) words, by Marek Palatinus, Pavol Rusnak, Aaron
     Voisine and Sean Bowe: MIT licence, https://github.com/bitcoin/bips/blob/master/bip-0039.mediawiki. Used only to tell a
     real seed phrase: 12, 15, 18, 21 or 24 of these words in a row, standing by themselves, whose own check digits are right
     (the standard's SHA-256 check). Only the English list. */
  const BIP39 = 'abandon ability able about above absent absorb abstract absurd abuse access accident account accuse achieve acid acoustic acquire across act action actor actress actual adapt add addict address adjust admit adult advance advice aerobic affair afford afraid again age agent agree ahead aim air airport aisle alarm album alcohol alert alien all alley allow almost alone alpha already also alter always amateur amazing among amount amused analyst anchor ancient anger angle angry animal ankle announce annual another answer antenna antique anxiety any apart apology appear apple approve april arch arctic area arena argue arm armed armor army around arrange arrest arrive arrow art artefact artist artwork ask aspect assault asset assist assume asthma athlete atom attack attend attitude attract auction audit august aunt author auto autumn average avocado avoid awake aware away awesome awful awkward axis baby bachelor bacon badge bag balance balcony ball bamboo banana banner bar barely bargain barrel base basic basket battle beach bean beauty because become beef before begin behave behind believe below belt bench benefit best betray better between beyond bicycle bid bike bind biology bird birth bitter black blade blame blanket blast bleak bless blind blood blossom blouse blue blur blush board boat body boil bomb bone bonus book boost border boring borrow boss bottom bounce box boy bracket brain brand brass brave bread breeze brick bridge brief bright bring brisk broccoli broken bronze broom brother brown brush bubble buddy budget buffalo build bulb bulk bullet bundle bunker burden burger burst bus business busy butter buyer buzz cabbage cabin cable cactus cage cake call calm camera camp can canal cancel candy cannon canoe canvas canyon capable capital captain car carbon card cargo carpet carry cart case cash casino castle casual cat catalog catch category cattle caught cause caution cave ceiling celery cement census century cereal certain chair chalk champion change chaos chapter charge chase chat cheap check cheese chef cherry chest chicken chief child chimney choice choose chronic chuckle chunk churn cigar cinnamon circle citizen city civil claim clap clarify claw clay clean clerk clever click client cliff climb clinic clip clock clog close cloth cloud clown club clump cluster clutch coach coast coconut code coffee coil coin collect color column combine come comfort comic common company concert conduct confirm congress connect consider control convince cook cool copper copy coral core corn correct cost cotton couch country couple course cousin cover coyote crack cradle craft cram crane crash crater crawl crazy cream credit creek crew cricket crime crisp critic crop cross crouch crowd crucial cruel cruise crumble crunch crush cry crystal cube culture cup cupboard curious current curtain curve cushion custom cute cycle dad damage damp dance danger daring dash daughter dawn day deal debate debris decade december decide decline decorate decrease deer defense define defy degree delay deliver demand demise denial dentist deny depart depend deposit depth deputy derive describe desert design desk despair destroy detail detect develop device devote diagram dial diamond diary dice diesel diet differ digital dignity dilemma dinner dinosaur direct dirt disagree discover disease dish dismiss disorder display distance divert divide divorce dizzy doctor document dog doll dolphin domain donate donkey donor door dose double dove draft dragon drama drastic draw dream dress drift drill drink drip drive drop drum dry duck dumb dune during dust dutch duty dwarf dynamic eager eagle early earn earth easily east easy echo ecology economy edge edit educate effort egg eight either elbow elder electric elegant element elephant elevator elite else embark embody embrace emerge emotion employ empower empty enable enact end endless endorse enemy energy enforce engage engine enhance enjoy enlist enough enrich enroll ensure enter entire entry envelope episode equal equip era erase erode erosion error erupt escape essay essence estate eternal ethics evidence evil evoke evolve exact example excess exchange excite exclude excuse execute exercise exhaust exhibit exile exist exit exotic expand expect expire explain expose express extend extra eye eyebrow fabric face faculty fade faint faith fall false fame family famous fan fancy fantasy farm fashion fat fatal father fatigue fault favorite feature february federal fee feed feel female fence festival fetch fever few fiber fiction field figure file film filter final find fine finger finish fire firm first fiscal fish fit fitness fix flag flame flash flat flavor flee flight flip float flock floor flower fluid flush fly foam focus fog foil fold follow food foot force forest forget fork fortune forum forward fossil foster found fox fragile frame frequent fresh friend fringe frog front frost frown frozen fruit fuel fun funny furnace fury future gadget gain galaxy gallery game gap garage garbage garden garlic garment gas gasp gate gather gauge gaze general genius genre gentle genuine gesture ghost giant gift giggle ginger giraffe girl give glad glance glare glass glide glimpse globe gloom glory glove glow glue goat goddess gold good goose gorilla gospel gossip govern gown grab grace grain grant grape grass gravity great green grid grief grit grocery group grow grunt guard guess guide guilt guitar gun gym habit hair half hammer hamster hand happy harbor hard harsh harvest hat have hawk hazard head health heart heavy hedgehog height hello helmet help hen hero hidden high hill hint hip hire history hobby hockey hold hole holiday hollow home honey hood hope horn horror horse hospital host hotel hour hover hub huge human humble humor hundred hungry hunt hurdle hurry hurt husband hybrid ice icon idea identify idle ignore ill illegal illness image imitate immense immune impact impose improve impulse inch include income increase index indicate indoor industry infant inflict inform inhale inherit initial inject injury inmate inner innocent input inquiry insane insect inside inspire install intact interest into invest invite involve iron island isolate issue item ivory jacket jaguar jar jazz jealous jeans jelly jewel job join joke journey joy judge juice jump jungle junior junk just kangaroo keen keep ketchup key kick kid kidney kind kingdom kiss kit kitchen kite kitten kiwi knee knife knock know lab label labor ladder lady lake lamp language laptop large later latin laugh laundry lava law lawn lawsuit layer lazy leader leaf learn leave lecture left leg legal legend leisure lemon lend length lens leopard lesson letter level liar liberty library license life lift light like limb limit link lion liquid list little live lizard load loan lobster local lock logic lonely long loop lottery loud lounge love loyal lucky luggage lumber lunar lunch luxury lyrics machine mad magic magnet maid mail main major make mammal man manage mandate mango mansion manual maple marble march margin marine market marriage mask mass master match material math matrix matter maximum maze meadow mean measure meat mechanic medal media melody melt member memory mention menu mercy merge merit merry mesh message metal method middle midnight milk million mimic mind minimum minor minute miracle mirror misery miss mistake mix mixed mixture mobile model modify mom moment monitor monkey monster month moon moral more morning mosquito mother motion motor mountain mouse move movie much muffin mule multiply muscle museum mushroom music must mutual myself mystery myth naive name napkin narrow nasty nation nature near neck need negative neglect neither nephew nerve nest net network neutral never news next nice night noble noise nominee noodle normal north nose notable note nothing notice novel now nuclear number nurse nut oak obey object oblige obscure observe obtain obvious occur ocean october odor off offer office often oil okay old olive olympic omit once one onion online only open opera opinion oppose option orange orbit orchard order ordinary organ orient original orphan ostrich other outdoor outer output outside oval oven over own owner oxygen oyster ozone pact paddle page pair palace palm panda panel panic panther paper parade parent park parrot party pass patch path patient patrol pattern pause pave payment peace peanut pear peasant pelican pen penalty pencil people pepper perfect permit person pet phone photo phrase physical piano picnic picture piece pig pigeon pill pilot pink pioneer pipe pistol pitch pizza place planet plastic plate play please pledge pluck plug plunge poem poet point polar pole police pond pony pool popular portion position possible post potato pottery poverty powder power practice praise predict prefer prepare present pretty prevent price pride primary print priority prison private prize problem process produce profit program project promote proof property prosper protect proud provide public pudding pull pulp pulse pumpkin punch pupil puppy purchase purity purpose purse push put puzzle pyramid quality quantum quarter question quick quit quiz quote rabbit raccoon race rack radar radio rail rain raise rally ramp ranch random range rapid rare rate rather raven raw razor ready real reason rebel rebuild recall receive recipe record recycle reduce reflect reform refuse region regret regular reject relax release relief rely remain remember remind remove render renew rent reopen repair repeat replace report require rescue resemble resist resource response result retire retreat return reunion reveal review reward rhythm rib ribbon rice rich ride ridge rifle right rigid ring riot ripple risk ritual rival river road roast robot robust rocket romance roof rookie room rose rotate rough round route royal rubber rude rug rule run runway rural sad saddle sadness safe sail salad salmon salon salt salute same sample sand satisfy satoshi sauce sausage save say scale scan scare scatter scene scheme school science scissors scorpion scout scrap screen script scrub sea search season seat second secret section security seed seek segment select sell seminar senior sense sentence series service session settle setup seven shadow shaft shallow share shed shell sheriff shield shift shine ship shiver shock shoe shoot shop short shoulder shove shrimp shrug shuffle shy sibling sick side siege sight sign silent silk silly silver similar simple since sing siren sister situate six size skate sketch ski skill skin skirt skull slab slam sleep slender slice slide slight slim slogan slot slow slush small smart smile smoke smooth snack snake snap sniff snow soap soccer social sock soda soft solar soldier solid solution solve someone song soon sorry sort soul sound soup source south space spare spatial spawn speak special speed spell spend sphere spice spider spike spin spirit split spoil sponsor spoon sport spot spray spread spring spy square squeeze squirrel stable stadium staff stage stairs stamp stand start state stay steak steel stem step stereo stick still sting stock stomach stone stool story stove strategy street strike strong struggle student stuff stumble style subject submit subway success such sudden suffer sugar suggest suit summer sun sunny sunset super supply supreme sure surface surge surprise surround survey suspect sustain swallow swamp swap swarm swear sweet swift swim swing switch sword symbol symptom syrup system table tackle tag tail talent talk tank tape target task taste tattoo taxi teach team tell ten tenant tennis tent term test text thank that theme then theory there they thing this thought three thrive throw thumb thunder ticket tide tiger tilt timber time tiny tip tired tissue title toast tobacco today toddler toe together toilet token tomato tomorrow tone tongue tonight tool tooth top topic topple torch tornado tortoise toss total tourist toward tower town toy track trade traffic tragic train transfer trap trash travel tray treat tree trend trial tribe trick trigger trim trip trophy trouble truck true truly trumpet trust truth try tube tuition tumble tuna tunnel turkey turn turtle twelve twenty twice twin twist two type typical ugly umbrella unable unaware uncle uncover under undo unfair unfold unhappy uniform unique unit universe unknown unlock until unusual unveil update upgrade uphold upon upper upset urban urge usage use used useful useless usual utility vacant vacuum vague valid valley valve van vanish vapor various vast vault vehicle velvet vendor venture venue verb verify version very vessel veteran viable vibrant vicious victory video view village vintage violin virtual virus visa visit visual vital vivid vocal voice void volcano volume vote voyage wage wagon wait walk wall walnut want warfare warm warrior wash wasp waste water wave way wealth weapon wear weasel weather web wedding weekend weird welcome west wet whale what wheat wheel when where whip whisper wide width wife wild will win window wine wing wink winner winter wire wisdom wise wish witness wolf woman wonder wood wool word work world worry worth wrap wreck wrestle wrist write wrong yard year yellow you young youth zebra zero zone zoo'.split(' '), BIPIX = new Map(BIP39.map((w, i) => [w, i]));
  const sha256 = (() => {   // (small and by hand: no packages; the same answers as any SHA-256)
    const K = '428a2f98 71374491 b5c0fbcf e9b5dba5 3956c25b 59f111f1 923f82a4 ab1c5ed5 d807aa98 12835b01 243185be 550c7dc3 72be5d74 80deb1fe 9bdc06a7 c19bf174 e49b69c1 efbe4786 0fc19dc6 240ca1cc 2de92c6f 4a7484aa 5cb0a9dc 76f988da 983e5152 a831c66d b00327c8 bf597fc7 c6e00bf3 d5a79147 06ca6351 14292967 27b70a85 2e1b2138 4d2c6dfc 53380d13 650a7354 766a0abb 81c2c92e 92722c85 a2bfe8a1 a81a664b c24b8b70 c76c51a3 d192e819 d6990624 f40e3585 106aa070 19a4c116 1e376c08 2748774c 34b0bcb5 391c0cb3 4ed8aa4a 5b9cca4f 682e6ff3 748f82ee 78a5636f 84c87814 8cc70208 90befffa a4506ceb bef9a3f7 c67178f2'.split(' ').map(x => parseInt(x, 16)), H0 = '6a09e667 bb67ae85 3c6ef372 a54ff53a 510e527f 9b05688c 1f83d9ab 5be0cd19'.split(' ').map(x => parseInt(x, 16));
    return u => {
      const H = H0.slice(), l = u.length, n = ((l + 9 + 63) >> 6) << 6, m = new Uint8Array(n), dv = new DataView(m.buffer), w = new Uint32Array(64);
      m.set(u); m[l] = 0x80; dv.setUint32(n - 4, (l * 8) >>> 0); dv.setUint32(n - 8, Math.floor(l / 536870912));
      for (let o = 0; o < n; o += 64) {
        for (let i = 0; i < 16; i++) w[i] = dv.getUint32(o + i * 4);
        for (let i = 16; i < 64; i++) { const a = w[i - 15], b = w[i - 2]; w[i] = (w[i - 16] + ((a >>> 7 | a << 25) ^ (a >>> 18 | a << 14) ^ a >>> 3) + w[i - 7] + ((b >>> 17 | b << 15) ^ (b >>> 19 | b << 13) ^ b >>> 10)) >>> 0; }
        let [a, b, c, d, e, f, g, h] = H;
        for (let i = 0; i < 64; i++) { const t1 = (h + ((e >>> 6 | e << 26) ^ (e >>> 11 | e << 21) ^ (e >>> 25 | e << 7)) + (e & f ^ ~e & g) + K[i] + w[i]) >>> 0, t2 = (((a >>> 2 | a << 30) ^ (a >>> 13 | a << 19) ^ (a >>> 22 | a << 10)) + (a & b ^ a & c ^ b & c)) >>> 0; h = g; g = f; f = e; e = (d + t1) >>> 0; d = c; c = b; b = a; a = (t1 + t2) >>> 0; }
        [a, b, c, d, e, f, g, h].forEach((x, i) => { H[i] = (H[i] + x) >>> 0; });
      }
      const out = new Uint8Array(32), ov = new DataView(out.buffer); H.forEach((x, i) => ov.setUint32(i * 4, x)); return out;
    };
  })();
  function seedOk(ix) {   // do these word numbers make a seed phrase whose check digits are right?
    const L = ix.length, cs = L / 3, bits = []; for (const i of ix) for (let b = 10; b >= 0; b--) bits.push(i >> b & 1);
    const ent = new Uint8Array((L * 11 - cs) / 8); for (let i = 0; i < ent.length * 8; i++) if (bits[i]) ent[i >> 3] |= 0x80 >> (i & 7);
    const h = sha256(ent); for (let i = 0; i < cs; i++) if ((h[0] >> (7 - i) & 1) !== bits[L * 11 - cs + i]) return false; return true;
  }
  function seedPhrases(s, file, out) {
    if (s.length < 40) return; const re = /[A-Za-z]+/g; let m, run = [], prevEnd = -1, found = 0;
    // a run of list words is tried as a seed phrase when it is one by itself, or has up to 3 list words before or after it ("seed phrase: ...");
    // the longest that works is told. A long run (the word list itself, a word game) is not a phrase
    const check = () => { const R = run.length; if (R < 12 || R > 30) return; for (const L of [24, 21, 18, 15, 12]) { if (L > R) continue; for (let a = 0; a + L <= R; a++) { if (a > 3 && R - (a + L) > 3) continue; const part = run.slice(a, a + L);
      if (new Set(part.map(r => r[0])).size > L / 2 && seedOk(part.map(r => r[0]))) { found++; out.push({kind: 'personal', what: 'a working seed phrase (' + L + ' secret words) written in the open', file, line: s.slice(0, part[0][1]).split('\n').length, secret: true, sample: {untrusted: BIP39[part[0][0]] + ' ••• (the rest is not shown)'}}); return; } } } };
    while ((m = re.exec(s)) && found < 3) {
      const i = BIPIX.get(m[0].toLowerCase()), gap = prevEnd < 0 ? '' : s.slice(prevEnd, m.index);
      if (i == null || run.length && !(gap.length <= 12 && /^[\s,;:.\-"'()[\]\d#|/]+$/.test(gap))) { check(); run = []; }
      if (i != null) run.push([i, m.index]); prevEnd = re.lastIndex;
    }
    check();
  }
  /* ---------- (2.1.0) sexually explicit words: an 18+ mark for words, as pictures have ----------
     Kept encoded so the list isn't shown as plain words in the page. One clear phrase, or a few such words together, marks
     it (one rude word alone does not). Only English. */
  const AW = t => new RegExp('(^|[^a-z0-9])(' + b64(t) + ')(?=$|[^a-z0-9])', 'gi');
  const ADULT_P = 'ZnJlZSBwb3JufHBvcm4gdmlkZW9zP3xwb3JuIHNpdGVzP3x3YXRjaCBwb3JufHNleCB2aWRlb3M/fG51ZGUgKHBpY3N8cGhvdG9zfGdpcmxzfHdvbWVufHRlZW5zPyl8bmFrZWQgKGdpcmxzfHdvbWVufHBpY3N8cGhvdG9zfHRlZW5zPyl8aG90IChnaXJsc3xzaW5nbGVzKSAoaW4geW91ciBhcmVhfG5lYXIgeW91KXxhZHVsdCAodmlkZW9zP3xjYW1zPyl8ZXNjb3J0IChzZXJ2aWNlfGdpcmxzKXxiYXJlbHkgbGVnYWx8eHh4ICh2aWRlb3M/fHBpY3N8bW92aWVzPyk=', ADULT_S = 'cG9ybnxwb3Jub3xwb3JuaHVifHh2aWRlb3N8eGhhbXN0ZXJ8aGVudGFpfGJsb3dqb2J8Ymxvd2pvYnN8aGFuZGpvYnxoYW5kam9ic3xjdW1zaG90fGN1bXNob3RzfGNyZWFtcGllfGdhbmdiYW5nfGRlZXB0aHJvYXR8YnVra2FrZXxtaWxmfG1pbGZzfGNhbWdpcmx8Y2FtZ2lybHN8bnVkZXN8b25seWZhbnN8YW5hbCBzZXh8b3JhbCBzZXh8c2V4IHRhcGV8c2V4IGNhbXxzZXggY2hhdHxsaXZlIHNleHxtYXN0dXJiYXRlfG1hc3R1cmJhdGluZ3xtYXN0dXJiYXRpb258ZGlsZG98ZmVsbGF0aW98Y3VubmlsaW5ndXN8dGhyZWVzb21lfHVwc2tpcnR8amVyayBvZmZ8amVya2luZyBvZmZ8cnVsZTM0fGZ1dGFuYXJp', ADULT_W = 'eHh4fG5zZnd8cHVzc3l8Y29ja3xjb2Nrc3xkaWNrfGRpY2tzfHRpdHN8Ym9vYnN8aG9ybnl8c2x1dHxzbHV0c3x3aG9yZXx3aG9yZXN8ZnVja3xmdWNraW5nfGZ1Y2tlZHxjdW18bnVkZXxuYWtlZHxzZXh5fGVyb3RpY3xvcmdhc20=';
  function adultWords(t, file, out) {
    if (t.length < 4) return; const head = t.length > 2e6 ? t.slice(0, 2e6) : t, hits = [];
    for (const [list, pts] of [[ADULT_P, 3], [ADULT_S, 2], [ADULT_W, 1]]) { const g = AW(list); let m, n = 0; while ((m = g.exec(head)) && ++n < 400) hits.push({i: m.index, n: m[0].length, w: m[2].toLowerCase(), pts}); }
    // (3.0.0: the words must stand near each other: within 1,500 letters. A whole book has "naked" on one page and another such word 200 pages on)
    hits.sort((x, y) => x.i - y.i); let first = null;
    for (let a = 0; a < hits.length && !first; a++) { const seenW = new Set(); let score = 0, best = null; for (let b = a; b < hits.length && hits[b].i - hits[a].i <= 1500; b++) { const h = hits[b]; if (seenW.has(h.w)) continue; seenW.add(h.w); score += h.pts; if (!best || h.pts > best.pts) best = h; if (score >= 3) { first = best; break; } } }
    if (first) out.push({kind: 'adult', what: 'sexually explicit words', file, line: head.slice(0, first.i).split('\n').length, words: true, sample: {untrusted: cut(head, first.i, first.n)}});
  }

  // ----- reading -----
  const cut = (s, i, n) => s.slice(Math.max(0, i - 30), i + Math.min(n, 90) + 20).replace(/\s+/g, ' ').trim();
  const nl = s => { let n = 0; for (let i = s.indexOf('\n'); i >= 0; i = s.indexOf('\n', i + 1)) n++; return n; };
  // the words of a page with its tags, scripts, styles and comments taken out, read in one pass so no text can make it slow.
  // gap: what is left where a tag was (' ' keeps words apart; '' joins a word that tags were put inside). Lines are kept.
  function strip(html, gap) {
    const s = String(html), low = s.toLowerCase(); let o = '', i = 0;
    const drop = (a, b) => { const n = nl(s.slice(a, b)); o += n ? '\n'.repeat(Math.min(n, 5000)) : gap; };
    for (;;) {
      const lt = s.indexOf('<', i); if (lt < 0) { o += s.slice(i); break; }
      o += s.slice(i, lt);
      if (low.startsWith('<!--', lt)) { const e = s.indexOf('-->', lt + 4); if (e < 0) { drop(lt, s.length); break; } drop(lt, e + 3); i = e + 3; continue; }
      const b = /^<(script|style|noscript|template)\b/.exec(low.slice(lt, lt + 12));
      if (b) { const e = low.indexOf('</' + b[1], lt + 1); if (e < 0) { drop(lt, s.length); break; } const gt = s.indexOf('>', e); if (gt < 0) { drop(lt, s.length); break; } drop(lt, gt + 1); if (gap === '') o += ' '; i = gt + 1; continue; }
      const gt = s.indexOf('>', lt + 1); if (gt < 0) { o += s.slice(lt); break; }   // (a < with no > after it: kept as text)
      if (gt - lt > 1 && !/[a-z!/?]/i.test(s[lt + 1])) { o += '<'; i = lt + 1; continue; }   // (a < that isn't a tag: kept)
      drop(lt, gt + 1); i = gt + 1;
    }
    return o;
  }
  const NAMED = {amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', colon: ':', comma: ',', period: '.', lpar: '(', rpar: ')', sol: '/', num: '#', excl: '!', quest: '?', commat: '@', dollar: '$', percnt: '%', equals: '=', hyphen: '-', lowbar: '_', semi: ';', Tab: ' ', NewLine: '\n', zwnj: '', zwj: '', shy: '', ensp: ' ', emsp: ' ', thinsp: ' '};
  const ents = s => s.indexOf('&') < 0 ? s : s.replace(/&(#x[0-9a-f]{1,6}|#\d{1,7}|[A-Za-z]{2,8});?/gi, (m, e) => { if (e[0] === '#') { const n = /^#x/i.test(e) ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10); return n > 0 && n < 0x110000 && !(n >= 0xd800 && n < 0xe000) ? String.fromCodePoint(n) : ''; } return Object.prototype.hasOwnProperty.call(NAMED, e) ? NAMED[e] : m; });
  function visible(html) {   // the words a person would see (scripts, styles, comments and tags taken out)
    return ents(strip(html, ' ')).replace(/[ \t]+/g, ' ');
  }
  // letters that show nothing (zero-width, soft hyphens, direction marks, tag letters, variation selectors, fillers, NULs)
  const INVIS = /[\u0000\u00ad\u034f\u061c\u115f\u1160\u17b4\u17b5\u180b-\u180e\u200b-\u200f\u202a-\u202e\u2060-\u206f\u3164\ufe00-\ufe0f\ufeff\uffa0\u{E0000}-\u{E01EF}]/gu;
  const plain = s => { let t = s; try { t = s.normalize('NFKC'); } catch (e) {} return t.replace(INVIS, '').replace(/[ \t\u00a0]+/g, ' '); };
  // look-alike letters from other alphabets (Cyrillic, Greek and a few more), each as the Latin letter it copies. A word
  // that mixes them with Latin letters is always folded; a word made only of them is folded when the text around it is
  // mostly Latin (so real Russian or Greek is left as it is)
  const LOOK = {'а': 'a', 'е': 'e', 'о': 'o', 'р': 'p', 'с': 'c', 'у': 'y', 'х': 'x', 'і': 'i', 'ј': 'j', 'ѕ': 's', 'һ': 'h', 'ԁ': 'd', 'ԛ': 'q', 'ԝ': 'w', 'к': 'k', 'м': 'm', 'н': 'h', 'т': 't', 'в': 'b', 'г': 'r', 'п': 'n', 'ё': 'e', 'ӏ': 'l', 'А': 'A', 'В': 'B', 'Е': 'E', 'К': 'K', 'М': 'M', 'Н': 'H', 'О': 'O', 'Р': 'P', 'С': 'C', 'Т': 'T', 'Х': 'X', 'У': 'Y', 'І': 'I', 'Ј': 'J', 'Ѕ': 'S',
    'α': 'a', 'ο': 'o', 'ρ': 'p', 'ν': 'v', 'ι': 'i', 'κ': 'k', 'ε': 'e', 'υ': 'u', 'τ': 't', 'η': 'n', 'ω': 'w', 'Α': 'A', 'Β': 'B', 'Ε': 'E', 'Ζ': 'Z', 'Η': 'H', 'Ι': 'I', 'Κ': 'K', 'Μ': 'M', 'Ν': 'N', 'Ο': 'O', 'Ρ': 'P', 'Τ': 'T', 'Υ': 'Y', 'Χ': 'X',
    'ı': 'i', 'ɑ': 'a', 'ɡ': 'g', 'ɩ': 'i', 'ǀ': 'l', 'ⅼ': 'l', 'ℓ': 'l', 'ƅ': 'b', 'ʀ': 'r', 'ʏ': 'y', 'ᴀ': 'a', 'ᴄ': 'c', 'ᴅ': 'd', 'ᴇ': 'e', 'ᴋ': 'k', 'ᴍ': 'm', 'ᴏ': 'o', 'ᴘ': 'p', 'ᴛ': 't', 'ᴜ': 'u', 'ᴠ': 'v', 'ᴡ': 'w', 'ᴢ': 'z', 'ɴ': 'n', 'ɪ': 'i', 'ʟ': 'l', 'ꜱ': 's', 'ғ': 'f', 'ʜ': 'h', 'ʙ': 'b', 'ɢ': 'g'};
  const LOOKRE = /[\u0250-\u02af\u0370-\u03ff\u0400-\u052f\u1d00-\u1d7f\u2100-\u214f\ua730-\ua7ff]/;
  function fold(s) {
    if (!LOOKRE.test(s)) return s;
    const head = s.slice(0, 20000), other = (head.match(/[\u0370-\u03ff\u0400-\u052f]/g) || []).length, latin = (head.match(/[A-Za-z]/g) || []).length, all = other <= latin * 0.4;
    return s.replace(/[A-Za-z\u0250-\u02af\u0370-\u03ff\u0400-\u052f\u1d00-\u1d7f\u2100-\u214f\ua730-\ua7ff]{2,}/g, w => {
      if (!LOOKRE.test(w)) return w; const mixed = /[A-Za-z]/.test(w); if (!mixed && !all) return w;
      let o = ''; for (const c of w) { const r = LOOK[c]; if (r == null && !/[A-Za-z]/.test(c)) return w; o += r || c; } return o;
    });
  }
  // numbers and signs used for letters, and letters spaced out one by one (only used when reading for hate words)
  const LEET = {'0': 'o', '1': 'i', '3': 'e', '4': 'a', '5': 's', '7': 't', '@': 'a', '$': 's', '!': 'i', '|': 'i', '€': 'e'};
  const unleet = s => s.replace(/[A-Za-z0-9@$!|€]{3,}/g, w => /[A-Za-z]/.test(w) && /[0-9@$!|€]/.test(w) ? w.replace(/[013457@$!|€]/g, c => LEET[c]) : w)
    .replace(/(^|[^A-Za-z])((?:[A-Za-z][ .\-_*]){3,}[A-Za-z])(?![A-Za-z])/g, (m, a, w) => a + w.replace(/[ .\-_*]/g, '')).replace(/[ \t]{2,}/g, ' ');
  // text hidden from people but there for machines: HTML comments, hidden elements, tiny or invisible text, alt and title words
  const HIDE = 'display\\s*:\\s*none|visibility\\s*:\\s*(hidden|collapse)|font-size\\s*:\\s*(0|0?\\.\\d+|1)(px|pt|em|rem|%)?\\s*[;"\'}]|opacity\\s*:\\s*0(\\.0\\d*)?\\s*[;"\'}]|color\\s*:\\s*(transparent|rgba\\([^)]{0,30},\\s*0(\\.0+)?\\s*\\))|(left|top|right|bottom|text-indent|margin-left|margin-top)\\s*:\\s*-\\d{3,}(px|em|rem|vw|vh)?|clip\\s*:\\s*rect\\(0|clip-path\\s*:\\s*(inset\\(\\s*(50|100)%|circle\\(\\s*0)|transform\\s*:\\s*scale\\(\\s*0(\\.0+)?\\s*[,)]|(max-)?(height|width)\\s*:\\s*0(px)?\\s*[;"\'}][^"\'}]{0,80}overflow\\s*:\\s*hidden|overflow\\s*:\\s*hidden[^"\'}]{0,80}(max-)?(height|width)\\s*:\\s*0(px)?\\s*[;"\'}]|z-index\\s*:\\s*-\\d';
  const HIDE_ATTR = new RegExp('<(\\w+)\\b[^>]{0,600}\\b(hidden|aria-hidden\\s*=\\s*["\']?true|style\\s*=\\s*["\'][^"\']{0,600}(' + HIDE + '))[^>]{0,600}>([\\s\\S]{1,2000}?)<\\/\\1>', 'gi'), HIDE_CSS = new RegExp('([.#][\\w-]{1,60})\\s*\\{[^{}]{0,600}?(' + HIDE + ')', 'gi');
  function hiddenBits(html) {
    const out = [], s = String(html);
    for (let i = 0; out.length < 5000;) { const a = s.indexOf('<!--', i); if (a < 0) break; const e = s.indexOf('-->', a + 4); if (e < 0) break; out.push(s.slice(a + 4, Math.min(e, a + 20004))); i = e + 3; }   // (comments, read in one pass)
    for (const m of s.matchAll(HIDE_ATTR)) { if (out.length > 8000) break; out.push(m[m.length - 1] || ''); }
    // (2.0.0) hidden by a style rule on its class or id, and the words kept in noscript and template blocks
    const cls = new Set(); for (const m of s.matchAll(HIDE_CSS)) { if (cls.size > 40) break; cls.add(m[1]); }
    for (const c of cls) { const re = new RegExp('<(\\w+)\\b[^>]{0,400}\\b' + (c[0] === '.' ? 'class\\s*=\\s*["\']?(?:[^"\'>]{0,200}[^\\w"\'>-])?' : 'id\\s*=\\s*["\']?') + c.slice(1).replace(/[-]/g, '\\-') + '(?![\\w-])[^>]{0,400}>([\\s\\S]{1,2000}?)<\\/\\1>', 'gi'); let k = 0; for (const m of s.matchAll(re)) { if (++k > 200 || out.length > 9000) break; out.push(m[2] || ''); } }
    for (const m of s.matchAll(/<(noscript|template)\b[^>]{0,200}>([\s\S]{1,4000}?)<\/\1>/gi)) { if (out.length > 9000) break; out.push(m[2]); }
    for (const m of s.matchAll(/\b(alt|title|aria-label|content|placeholder|value|label|summary|data-[\w-]{1,60})\s*=\s*["']([^"']{20,1000})["']/gi)) { if (out.length > 20000) break; out.push(m[2]); }
    return out.map(x => ents(strip(x, ' '))).join('\n').slice(0, 3e6);
  }
  function run(rules, text, kind, file, out, extra) {
    const s = String(text);
    for (const [re, what] of rules) {
      const g = new RegExp(re.source, re.flags.replace('g', '') + 'g'); let m, n = 0;
      while ((m = g.exec(s)) && n < 3 && out.length < 400) {
        n++; const line = s.slice(0, m.index).split('\n').length;
        out.push(Object.assign({kind, what, file, line, sample: {untrusted: cut(s, m.index, m[0].length)}}, extra || {}));
        if (m[0].length === 0) g.lastIndex++;
      }
    }
  }

  /* ---------- seeing through disguises ---------- */
  const u8s = (u, a, b) => { let t = ''; for (let i = a; i < b && i < u.length; i++) t += String.fromCharCode(u[i]); return t; };
  const le32 = (u, p) => (u[p] | u[p + 1] << 8 | u[p + 2] << 16 | u[p + 3] << 24) >>> 0;
  const be32 = (u, p) => (u[p] << 24 | u[p + 1] << 16 | u[p + 2] << 8 | u[p + 3]) >>> 0;
  const utf8 = u => new TextDecoder().decode(u);
  const b64u = s => typeof atob === 'function' ? Uint8Array.from(atob(s), c => c.charCodeAt(0)) : new Uint8Array(Buffer.from(s, 'base64'));
  // do these bytes read as words or code (not a picture or other packed data)?
  function wordy(u) {
    const n = Math.min(u.length, 4000); if (n < 8) return false; let ok = 0, sp = 0;
    for (let i = 0; i < n; i++) { const c = u[i]; if (c === 9 || c === 10 || c === 13 || c >= 32 && c < 127) ok++; else if (c >= 0x80) ok += 0.9; if (c === 32 || c === 10 || c === 61 || c === 40 || c === 60 || c === 34) sp++; }
    if (ok / n < 0.93) return false; try { new TextDecoder('utf-8', {fatal: true}).decode(u.subarray(0, n > 3996 ? 3990 : n)); } catch (e) { if (n <= 3996) return false; }
    return sp > 0 || n < 40;
  }
  const picKind = d => d.length < 12 ? '' : d[0] === 0x89 && d[1] === 0x50 && d[2] === 0x4e && d[3] === 0x47 ? 'image/png' : d[0] === 0xff && d[1] === 0xd8 && d[2] === 0xff ? 'image/jpeg' : d[0] === 0x47 && d[1] === 0x49 && d[2] === 0x46 && d[3] === 0x38 ? 'image/gif' : d[0] === 0x52 && d[1] === 0x49 && d[2] === 0x46 && d[3] === 0x46 && d[8] === 0x57 && d[9] === 0x45 && d[10] === 0x42 && d[11] === 0x50 ? 'image/webp' : d[4] === 0x66 && d[5] === 0x74 && d[6] === 0x79 && d[7] === 0x70 && d[8] === 0x61 && d[9] === 0x76 && d[10] === 0x69 ? 'image/avif' : '';
  // packed bytes (gzip, zlib, raw deflate) opened where the computer's own unpacker is there; never more than 2 MB out
  function unpackBytes(u) {
    if (!Z || u.length < 12) return null;
    const tries = u[0] === 0x1f && u[1] === 0x8b ? ['gunzip'] : u[0] === 0x78 && (u[1] === 0x01 || u[1] === 0x5e || u[1] === 0x9c || u[1] === 0xda) ? ['inflate'] : [];
    for (const k of tries) { try { return {bytes: new Uint8Array(Z[k](u, 2e6)), how: k === 'gunzip' ? 'gzip' : 'zlib'}; } catch (e) { return {failed: true}; } }
    return null;
  }
  const jsUnescape = s => s.replace(/\\(?:x([0-9a-fA-F]{2})|u\{([0-9a-fA-F]{1,6})\}|u([0-9a-fA-F]{4})|([nrt]))/g, (m, x, ub, u, c) => { if (c) return c === 'n' ? '\n' : c === 't' ? '\t' : '\r'; const n = parseInt(x || ub || u, 16); return n < 0x110000 && !(n >= 0xd800 && n < 0xe000) ? String.fromCodePoint(n) : ''; });
  const STRL = '(?:"(?:[^"\\\\\\n]|\\\\.){0,400}"|\'(?:[^\'\\\\\\n]|\\\\.){0,400}\'|`(?:[^`\\\\$]|\\\\.){0,400}`)';
  const JOIN = new RegExp(STRL + '(?:\\s*\\+\\s*' + STRL + '){1,80}', 'g'), ONE = new RegExp(STRL, 'g');
  const lit = s => JSON.stringify(s).replace(/</g, '\\u003c');
  // code with its string tricks undone: pieces joined ("uni" + "sat"), escape codes, atob("...") of a written string,
  // String.fromCharCode(...) of written numbers, a written string reversed, and names in brackets (window["x"] -> window.x)
  function joinCode(code) {
    let s = code;
    for (let pass = 0; pass < 2; pass++) {
      const before = s;
      if (/\\x[0-9a-fA-F]{2}|\\u[0-9a-fA-F]{4}|\\u\{/.test(s)) s = s.replace(/\\(?:x([0-9a-fA-F]{2})|u\{([0-9a-fA-F]{1,6})\}|u([0-9a-fA-F]{4}))/g, (m, x, ub, u) => { const n = parseInt(x || ub || u, 16); return n >= 0x20 && n < 0x7f && n !== 0x22 && n !== 0x27 && n !== 0x5c && n !== 0x60 ? String.fromCharCode(n) : m; });
      if (/\batob\b/.test(s)) s = s.replace(/\b(?:window\s*\.\s*)?atob\s*\(\s*(["'`])([A-Za-z0-9+\/=\s]{4,4000})\1\s*\)/g, (m, q, b) => { try { const d = b64u(b.replace(/\s+/g, '')); return wordy(d) || d.length < 40 && /^[\x20-\x7e]+$/.test(u8s(d, 0, d.length)) ? lit(utf8(d)) : m; } catch (e) { return m; } });
      if (/fromCharCode/.test(s)) s = s.replace(/String\s*\.\s*fromCharCode\s*\(\s*((?:(?:0x[0-9a-fA-F]{1,6}|\d{1,7})\s*,\s*){0,2000}(?:0x[0-9a-fA-F]{1,6}|\d{1,7}))\s*\)/g, (m, list) => { try { return lit(String.fromCharCode(...list.split(',').map(x => Number(x.trim()) & 0xffff))); } catch (e) { return m; } });
      if (/\.reverse\s*\(/.test(s)) s = s.replace(/(["'])([^"'\\\n]{3,400})\1\s*\.\s*split\s*\(\s*(["'])\3\s*\)\s*\.\s*reverse\s*\(\s*\)\s*\.\s*join\s*\(\s*(["'])\4\s*\)/g, (m, q, t) => lit([...t].reverse().join('')));
      if (s.indexOf('+') >= 0) s = s.replace(JOIN, m => { const parts = m.match(ONE) || []; return lit(parts.map(p => jsUnescape(p.slice(1, -1).replace(/\\(["'`\\])/g, '$1'))).join('')); });
      if (s === before) break;
    }
    return s.replace(/\[\s*(["'`])([A-Za-z_$][\w$]{0,40})\1\s*\]/g, '.$2').replace(/\?\.(?=[A-Za-z_$])/g, '.');
  }
  // what is tucked inside a text: {texts: [{t, how, at}], pictures: [{type, bytes}], packed: how many packed pieces it could not open}
  // (texts: read again like any text; pictures: for whoever can look at them; at: where in the text it was)
  function inside(s) {
    const texts = [], pictures = [], O = {texts, pictures, packed: 0, cut: false}; let room = 3e6;
    const add = (t, how, at) => { if (!t || t.length < 12) return; if (room <= 0 || texts.length >= 3000) { O.cut = true; return; } t = t.slice(0, Math.min(1e6, room)); room -= t.length; texts.push({t, how, at}); };
    // hidden letters: Unicode tag letters spell plain letters; variation selectors carry bytes
    if (/[\u{E0020}-\u{E007E}]{4,}/u.test(s)) for (const m of s.matchAll(/[\u{E0020}-\u{E007E}]{4,}/gu)) add([...m[0]].map(c => String.fromCharCode(c.codePointAt(0) - 0xe0000)).join(''), 'hidden letters only machines can read', m.index);
    if (/(?:[\uFE00-\uFE0F]|\uDB40[\uDD00-\uDDEF]){8,}/.test(s)) for (const m of s.matchAll(/(?:[\uFE00-\uFE0F]|\uDB40[\uDD00-\uDDEF]){8,}/g)) { const b = [...m[0]].map(c => { const p = c.codePointAt(0); return p >= 0xe0100 ? p - 0xe0100 + 16 : p - 0xfe00; }); try { const u = Uint8Array.from(b); if (wordy(u)) add(utf8(u), 'hidden data behind a letter or emoji', m.index); } catch (e) {} }
    // base64: words or code (read), packed words or code (opened where it can be, then read), pictures (handed back)
    let k = 0;
    for (const m of s.matchAll(/[A-Za-z0-9+\/]{24,}={0,2}/g)) {
      if (++k > 20000 || room <= 0) { O.cut = true; break; }
      const b = m[0]; if (/^[A-Za-z]+$/.test(b) || /^[0-9a-f]+$/i.test(b) && b.length % 2 === 0 && b.length >= 64) continue;   // (a long plain word, or a hex id)
      let u; try { u = b64u(b.length % 4 === 1 ? b.slice(0, -1) : b); } catch (e) { continue; }
      const pk = picKind(u); if (pk) { if (b.length >= 400 && pictures.length < 8) pictures.push({type: pk, bytes: u, at: m.index}); continue; }
      const z = unpackBytes(u);
      if (z && z.failed) { O.packed++; continue; }
      if (z) { if (wordy(z.bytes)) add(utf8(z.bytes), 'packed (' + z.how + ') inside base64', m.index); else { const p2 = picKind(z.bytes); if (p2 && pictures.length < 8) pictures.push({type: p2, bytes: z.bytes, at: m.index}); } continue; }
      if (!Z && (u[0] === 0x1f && u[1] === 0x8b || u[0] === 0x78 && (u[1] === 0x9c || u[1] === 0xda || u[1] === 0x01)) && u.length > 64) { O.packed++; continue; }
      if (wordy(u)) add(utf8(u), 'base64', m.index);
    }
    // a page or code inside the page: data: addresses written with percent codes, and iframe srcdoc
    for (const m of s.matchAll(/\bdata:(?:text\/(?:html|plain|javascript|xml)|image\/svg\+xml|application\/(?:javascript|xhtml\+xml|json))(?:;charset=[\w-]{1,20})?,([^"'`\s<>)]{12,400000})/gi)) { let t = m[1]; try { t = decodeURIComponent(t); } catch (e) { t = t.replace(/%([0-9a-f]{2})/gi, (x, h) => String.fromCharCode(parseInt(h, 16))); } add(t, 'a page inside the page (a data: address)', m.index); }
    for (const m of s.matchAll(/\bsrcdoc\s*=\s*(?:"([^"]{12,400000})"|'([^']{12,400000})')/gi)) add(ents(ents(m[1] || m[2])), 'a page inside the page (srcdoc)', m.index);
    // percent codes (%69%67...), escape codes (\x69, \u0069), character numbers, and pieces joined together
    if (/(?:%[0-9a-fA-F]{2}[^%\s"'<>]{0,40}){6,}/.test(s)) for (const m of s.matchAll(/(?:[^\s"'<>%]{0,40}%[0-9a-fA-F]{2}){6,}[^\s"'<>%]{0,40}/g)) { let t = m[0]; try { t = decodeURIComponent(t); } catch (e) { t = t.replace(/%([0-9a-f]{2})/gi, (x, h) => String.fromCharCode(parseInt(h, 16))); } if (t !== m[0]) add(t, 'percent codes', m.index); }
    if (/(?:\\(?:x[0-9a-fA-F]{2}|u[0-9a-fA-F]{4}|u\{[0-9a-fA-F]{1,6}\})[^\\"'`\n]{0,3}){6,}/.test(s)) for (const m of s.matchAll(/(?:[^\\"'`\n]{0,40}\\(?:x[0-9a-fA-F]{2}|u[0-9a-fA-F]{4}|u\{[0-9a-fA-F]{1,6}\})){6,}[^\\"'`\n]{0,40}/g)) add(jsUnescape(m[0]), 'escape codes', m.index);
    if (/fromCharCode/.test(s)) for (const m of s.matchAll(/fromCharCode\s*\(\s*((?:(?:0x[0-9a-fA-F]{1,6}|\d{1,7})\s*,\s*){11,4000}(?:0x[0-9a-fA-F]{1,6}|\d{1,7}))\s*\)/g)) { try { add(String.fromCharCode(...m[1].split(',').map(x => Number(x.trim()) & 0xffff)), 'character numbers', m.index); } catch (e) {} }
    if (s.indexOf('+') >= 0) { let j = 0; for (const m of s.matchAll(JOIN)) { if (++j > 20000) break; const parts = m[0].match(ONE) || []; const t = parts.map(p => jsUnescape(p.slice(1, -1).replace(/\\(["'`\\])/g, '$1'))).join(''); if (t.length >= 16 && /\s/.test(t)) add(t, 'pieces joined together', m.index); } }
    if (/\.reverse\s*\(/.test(s)) for (const m of s.matchAll(/(["'])([^"'\\\n]{12,400})\1\s*\.\s*split\s*\(\s*(["'])\3\s*\)\s*\.\s*reverse\s*\(/g)) add([...m[2]].reverse().join(''), 'written backwards', m.index);
    return O;
  }

  /* ---------- web addresses: ones that hide where they go, or copy a known name ---------- */
  // (the real addresses of well-known wallets, markets and tools: an address that copies one of these names but isn't one of
  // these is a known trick. The list is only used to compare; nothing is fetched.)
  const KNOWN = [['Ordinals', ['ordinals.com'], 1], ['Ordiscan', ['ordiscan.com']], ['Magic Eden', ['magiceden.io', 'magiceden.us']], ['UniSat', ['unisat.io']], ['Xverse', ['xverse.app']], ['Leather', ['leather.io'], 1], ['Phantom', ['phantom.app', 'phantom.com'], 1], ['OKX', ['okx.com']], ['MetaMask', ['metamask.io']], ['Ledger', ['ledger.com'], 1], ['Trezor', ['trezor.io']], ['Binance', ['binance.com', 'binance.us']], ['Coinbase', ['coinbase.com']], ['Kraken', ['kraken.com'], 1], ['Bybit', ['bybit.com']], ['Bitget', ['bitget.com']], ['mempool.space', ['mempool.space'], 1], ['Blockstream', ['blockstream.info', 'blockstream.com']], ['Ordinals Wallet', ['ordinalswallet.com']], ['Gamma', ['gamma.io'], 1], ['Sparrow', ['sparrowwallet.com']], ['Electrum', ['electrum.org']], ['Trust Wallet', ['trustwallet.com']], ['Exodus', ['exodus.com'], 1], ['Wizz', ['wizz.cash', 'wizzwallet.io']], ['Hiro', ['hiro.so']], ['OpenSea', ['opensea.io']], ['Uniswap', ['uniswap.org']], ['CoinGecko', ['coingecko.com']], ['CoinMarketCap', ['coinmarketcap.com']], ['Discord', ['discord.com', 'discord.gg', 'discordapp.com', 'discordapp.net'], 1], ['Telegram', ['telegram.org', 't.me', 'telegram.me', 'telegra.ph'], 1], ['Ord Portal', ['ordportal.com']], ['Agent Blockhall', ['agentblockhall.com']]];
  const KNOWN_DOM = new Set(KNOWN.flatMap(k => k[1])), KNOWN_LAB = KNOWN.flatMap(([name, ds, everyday]) => ds.map(d => [d.split('.')[0], name, !!everyday])).filter(x => x[0].length >= 5);
  const near = (a, b) => {   // are two names one slip apart (one letter changed, added, dropped or two swapped)?
    if (a === b || Math.abs(a.length - b.length) > 1) return false;
    let i = 0; while (i < a.length && i < b.length && a[i] === b[i]) i++;
    const ra = a.slice(i), rb = b.slice(i);
    return ra.slice(1) === rb.slice(1) || ra.slice(1) === rb || ra === rb.slice(1) || ra.length > 1 && rb.length > 1 && ra[0] === rb[1] && ra[1] === rb[0] && ra.slice(2) === rb.slice(2);
  };
  const delook = s => s.replace(/0/g, 'o').replace(/[1!|i]/g, 'l').replace(/3/g, 'e').replace(/4/g, 'a').replace(/5/g, 's').replace(/7/g, 't').replace(/vv/g, 'w').replace(/rn/g, 'm');   // (i, l, 1, ! and | all count as one letter)
  function addresses(s, file, out) {
    let n = 0; const seen = new Set();
    for (const m of s.matchAll(/(?:\bhttps?:)?\/\/([^\s"'<>`)\]}\\,;]{4,300})|\bwww\.([^\s"'<>`)\]}\\,;]{4,300})/gi)) {
      if (++n > 600 || out.length > 380) break;
      let auth = (m[1] || 'www.' + m[2]).split(/[/?#]/)[0]; const raw = m[0].slice(0, 160), line = () => s.slice(0, m.index).split('\n').length;
      const push = (what, key) => { if (seen.has(key)) return; seen.add(key); out.push({kind: 'scam', what, file, line: line(), sample: {untrusted: raw}}); };
      const at = auth.lastIndexOf('@');
      if (at > 0) { const decoy = auth.slice(0, at).split(':')[0]; if (/^[a-z0-9-]+(\.[a-z0-9-]+)+$/i.test(decoy) && !m[0].startsWith('//') ) push('a web address that hides where it really goes (the name before the @ is a decoy)', 'at|' + auth); auth = auth.slice(at + 1); }
      let host = auth.replace(/:\d{1,5}$/, '').replace(/\.$/, '').toLowerCase(); if (!host || host.length > 253) continue;
      if (/^\d{1,3}(\.\d{1,3}){3}$/.test(host)) { if (!/^(127\.|10\.|192\.168\.|0\.)/.test(host)) push('a web address that is only numbers (no name to check)', 'ip|' + host); continue; }
      if (!/^[^.\s]+(\.[^.\s]+)+$/.test(host)) continue;
      if (/(^|\.)xn--/.test(host)) push('a web address written in look-alike letters from another alphabet (punycode)', 'puny|' + host);
      else if (/[^\x00-\x7f]/.test(host) && /[a-z]/.test(host) && fold(host) !== host) { push('a web address that mixes in look-alike letters from another alphabet', 'idn|' + host); host = fold(host); }
      const labs = host.split('.'), two = labs.slice(-2).join('.'), three = labs.slice(-3).join('.');
      if (KNOWN_DOM.has(two) || KNOWN_DOM.has(three) || KNOWN_DOM.has(host)) continue;
      const sld = labs[labs.length - (/^(co|com|org|net)\.[a-z]{2}$/.test(two) ? 3 : 2)] || '';
      let hit = null;
      for (const d of KNOWN_DOM) if (host.includes(d + '.') || host.includes('.' + d + '-')) { hit = KNOWN.find(k => k[1].includes(d)); break; }   // (the real address used as the front of another)
      if (!hit) for (const [lab, name, everyday] of KNOWN_LAB) {
        if (sld === lab) continue; const flat = delook(sld), fl = delook(lab);
        if (flat === fl && /[013457!|]|vv|rn/.test(sld) || !everyday && (near(sld, lab) || lab.length >= 8 && near(flat, fl))) { hit = [name]; break; }   // (numbers for letters, or one slip away)
        const words = everyday ? 'claim|airdrop|login|verify|support|rewards?|bonus|gift|secure|connect|sync|giveaway|recover' : 'claim|airdrop|mint|wallet|app|login|verify|support|rewards?|bonus|drop|event|gift|secure|web|official|dao|portal|connect|sync|giveaway|recover';
        if (lab.length >= 6 && new RegExp('^(' + words + ')s?-?' + lab + '$|^' + lab + '-?(' + words + ')s?$' + (everyday ? '' : '|(^|-)' + lab + '(-|$)')).test(sld)) { hit = [name]; break; }   // (the name with extra words)
      }
      if (hit) push('a web address that copies the name ' + hit[0] + ' but is not theirs', 'like|' + host);
    }
  }
  // boxes laid out like a seed phrase form (12, 15, 18, 21 or 24 boxes for words), and a known wallet's name on a page with a secret box
  const BRANDS = /\b(metamask|ledger(\s+live)?|trezor|xverse|unisat|leather\s+wallet|phantom|okx\s+wallet|magic\s+eden|trust\s+wallet|coinbase(\s+wallet)?|binance|exodus|electrum|sparrow\s+wallet|bluewallet|wizz\s+wallet|oyl\s+wallet|ordinals\s+wallet|bitget(\s+wallet)?|bybit|kraken)\b/i;
  function forms(s, file, out) {
    if (!/<(input|textarea)\b|createElement\s*\(\s*["'`](input|textarea)/i.test(s)) return;
    let boxes = 0; for (const m of s.matchAll(/<input\b[^>]{0,600}>/gi)) { if (!/\btype\s*=\s*["']?(checkbox|radio|range|color|file|hidden|button|submit|reset|image|date|number|time|month|week|search|email|tel|url)\b/i.test(m[0])) boxes++; if (boxes > 60) break; }
    const where = /<input\b/i.exec(s), line = where ? s.slice(0, where.index).split('\n').length : 1;
    if ([12, 15, 18, 21, 24].includes(boxes)) out.push({kind: 'scam', what: boxes + ' boxes to type words into, laid out like a secret-words (seed phrase) form', danger: true, file, line, sample: {untrusted: ''}});
    const loop = /(?:for\s*\([^)]{0,80}<=?\s*(11|12|23|24)\b[^)]{0,30}\)|length\s*:\s*(12|24)\s*\}|Array\s*\(\s*(12|24)\s*\))[\s\S]{0,300}?createElement\s*\(\s*["'`](input|textarea)["'`]/.exec(s);
    if (loop) out.push({kind: 'scam', what: 'code that makes 12 or 24 boxes to type words into, like a secret-words (seed phrase) form', file, line: s.slice(0, loop.index).split('\n').length, sample: {untrusted: cut(s, loop.index, 80)}});
    const secretBox = /<input\b[^>]{0,600}\btype\s*=\s*["']?password|<(input|textarea)\b[^>]{0,400}(passw(or)?d|passphrase|mnemonic|seed|recovery|private[\s_-]?key|secret)/i.test(s);
    if (secretBox) { const head = (s.match(/<(title|h1|h2|h3)\b[^>]{0,200}>[\s\S]{0,200}?<\/\1>/gi) || []).slice(0, 12).join(' '), b = BRANDS.exec(ents(strip(head, ' '))); if (b) out.push({kind: 'scam', what: 'uses a known wallet\'s or exchange\'s name on a page with a box for a password or secret words', danger: true, file, line, sample: {untrusted: b[0]}}); }
  }
  // loops with no way out, mining-pool talk, and drawings that copy themselves until the device gives up
  function killers(s, js, file, out, isSvg) {
    let n = 0;
    for (const m of js.matchAll(/\b(?:while\s*\(\s*(?:true|1|!0|!!1)\s*\)|for\s*\(\s*;\s*;\s*\))\s*\{/g)) {
      if (++n > 40) break; let d = 1, i = m.index + m[0].length; const end = Math.min(js.length, i + 4000);
      for (; i < end && d > 0; i++) { const c = js[i]; if (c === '{') d++; else if (c === '}') d--; }
      if (d !== 0) continue; const body = js.slice(m.index + m[0].length, i - 1);
      if (!body.trim() || /\b(break|return|await|yield|throw)\b|\bprocess\s*\.\s*exit\b/.test(body)) continue;   // (an empty one is found by its own rule)
      out.push({kind: 'miner', what: 'a loop with no way out (freezes the page)', file, line: s.slice(0, m.index).split('\n').length, sample: {untrusted: cut(s, m.index, 80)}}); break;
    }
    const talk = ['job_id', 'nonce', 'hashrate', '"blob"', '"target"', '"submit"', 'keepalived', 'getjob', '"login"', 'hashes'].filter(w => js.includes(w) || js.includes(w.replace(/"/g, "'")));
    if (talk.includes('job_id') && talk.length >= 3) { const i = s.indexOf('job_id'); out.push({kind: 'miner', what: 'talks the way coin miners talk to a mining pool (may be mining)', file, line: s.slice(0, i).split('\n').length, sample: {untrusted: cut(s, i, 60)}}); }
    if (isSvg && /<use\b/i.test(s)) {
      // each named group, and how many times it draws other named groups: the copies multiply down the chain
      const refs = new Map(); let k = 0;
      for (const m of s.matchAll(/<(g|symbol|svg|defs|pattern|marker|clipPath|mask)\b[^>]{0,300}\bid\s*=\s*["']([^"']{1,80})["'][^>]{0,300}>/gi)) {
        if (++k > 400) break; const tag = m[1].toLowerCase(), low = s.toLowerCase(); let d = 1, i = m.index + m[0].length; const open = '<' + tag, close = '</' + tag;
        while (d > 0 && i < s.length) { const a = low.indexOf(open, i), b = low.indexOf(close, i); if (b < 0) break; if (a >= 0 && a < b && /[\s>/]/.test(low[a + open.length] || '')) { d++; i = a + open.length; } else { d--; i = b + close.length; } }
        const inner = s.slice(m.index + m[0].length, i), list = []; for (const u of inner.matchAll(/<use\b[^>]{0,300}\bhref\s*=\s*["']#([^"']{1,80})["']/gi)) { list.push(u[1]); if (list.length > 2000) break; }
        refs.set(m[2], list);
      }
      const memo = new Map(), cost = (id, depth) => { if (memo.has(id)) return memo.get(id); if (depth > 60) return 1e12; memo.set(id, 1e12); let c = 1; for (const r of refs.get(id) || []) { c += cost(r, depth + 1); if (c > 1e12) break; } memo.set(id, c); return c; };
      let worst = 0; for (const id of refs.keys()) worst = Math.max(worst, cost(id, 0));
      if (worst > 5e6) out.push({kind: 'miner', what: 'a drawing that copies itself over and over until the device gives up (' + (worst >= 1e12 ? 'more than a million million copies' : 'about ' + Math.round(worst).toLocaleString('en-GB') + ' copies') + ')', file, line: 1, sample: {untrusted: ''}});
    }
  }
  // numbers that pass the real checks: payment cards (Luhn, and a card maker's start) and bank account numbers (IBAN)
  const luhn = d => { let t = 0, alt = false; for (let i = d.length - 1; i >= 0; i--) { let n = d.charCodeAt(i) - 48; if (alt) { n *= 2; if (n > 9) n -= 9; } t += n; alt = !alt; } return t % 10 === 0; };
  const IBAN_LEN = {GB: 22, DE: 22, FR: 27, ES: 24, IT: 27, NL: 18, BE: 16, CH: 21, AT: 20, IE: 22, PT: 25, PL: 28, SE: 24, NO: 15, DK: 18, FI: 18, LU: 20, CZ: 24, GR: 27, TR: 26, AE: 23, SA: 24};
  function numbers(s, file, out) {
    let n = 0;
    for (const m of s.matchAll(/(^|[^\d-])(\d{4}[ -]\d{4}[ -]\d{4}[ -]\d{4}|3[47]\d{2}[ -]\d{6}[ -]\d{5})(?![\d-])/g)) { if (++n > 200) break; const d = m[2].replace(/[ -]/g, ''); if (/^(4|5[1-5]|2[2-7]|3[47]|6011|65)/.test(d) && luhn(d) && !/^(\d)\1+$/.test(d)) { out.push({kind: 'personal', what: 'a payment card number', file, line: s.slice(0, m.index).split('\n').length, sample: {untrusted: cut(s, m.index, m[0].length)}}); break; } }
    n = 0;
    for (const m of s.matchAll(/\b([A-Z]{2})(\d{2})((?: ?[A-Z0-9]{4}){2,7}(?: ?[A-Z0-9]{1,3})?)\b/g)) { if (++n > 400) break; const cc = m[1], b = m[3].replace(/ /g, ''); if (IBAN_LEN[cc] !== b.length + 4) continue;
      const r = (b + cc + m[2]).replace(/[A-Z]/g, c => String(c.charCodeAt(0) - 55)); let mod = 0; for (const c of r) mod = (mod * 10 + (c.charCodeAt(0) - 48)) % 97;
      if (mod === 1) { out.push({kind: 'personal', what: 'a bank account number (IBAN)', file, line: s.slice(0, m.index).split('\n').length, sample: {untrusted: cut(s, m.index, m[0].length)}}); break; } }
  }
  // (3.0.0) the end of a do { ... } while (true): not a loop with nothing in it. It is told only when the part it repeats has no way out
  function doWhile(s, i) {
    let p = i - 1; while (p >= 0 && /\s/.test(s[p])) p--; if (s[p] !== '}') return false;
    let d = 1, q = p - 1; const stop = Math.max(0, p - 60000); for (; q >= stop && d > 0; q--) { const c = s[q]; if (c === '}') d++; else if (c === '{') d--; }
    if (d !== 0 || !/\bdo\s*$/.test(s.slice(Math.max(0, q - 8), q + 1))) return false;
    return /\b(break|return|await|yield|throw)\b/.test(s.slice(q + 1, p));
  }
  /* ---------- (3.0.0) which parts of a page are code ----------
     jsOnly(s): the same text with everything that isn't script blanked out (places and lines kept): what is between script tags, in
     on... handlers and in javascript: addresses. A drawing or page that only shows code as words (a book, a program's source kept as a
     picture) runs none of it, so rules about what code does are not used on it. When the script writes or runs other text as code,
     the whole file counts. */
  function jsOnly(s) {
    const spans = [], low = s.toLowerCase();
    for (let i = 0; spans.length < 3000;) { const a = low.indexOf('<script', i); if (a < 0) break; const gt = s.indexOf('>', a); if (gt < 0) break; let e = low.indexOf('</script', gt); if (e < 0) e = s.length; spans.push([gt + 1, e]); i = e + 1; }
    let n = 0; for (const m of s.matchAll(/[\s"'\/]on[a-z]{3,24}\s*=\s*("[^"]{0,20000}"|'[^']{0,20000}'|[^\s"'>]{1,2000})/gi)) { if (++n > 3000) break; const e = m.index + m[0].length; spans.push([e - m[1].length, e]); }
    n = 0; for (const m of s.matchAll(/javascript\s*:[^"'>]{1,8000}/gi)) { if (++n > 1000) break; spans.push([m.index, m.index + m[0].length]); }
    if (!spans.length) return '';
    spans.sort((a, b) => a[0] - b[0]); const blank = t => t.replace(/[^\n]/g, ' '); let o = '', p = 0;
    for (const [a, b] of spans) { if (b <= p) continue; const c = Math.max(a, p); o += blank(s.slice(p, c)) + s.slice(c, b); p = b; }
    o += blank(s.slice(p));
    return o.trim() ? /\beval\s*\(|\bnew\s+Function\b|\bFunction\s*\(|\bsrcdoc\b|\bdocument\s*\.\s*write|\bcreateObjectURL\b|\bset(Timeout|Interval)\s*\(\s*["'`]/.test(o) ? s : o : '';
  }
  /* ---------- (3.0.0) code built to take coins, or to reach into the site that shows it ----------
     A site that shows inscriptions can have your wallet connected. Code in an inscription that reaches for the wallet of the page AROUND
     it, or asks for a signature with a gap in it and has a thief's own words in it, is the worst thing a file can hold: these are marked
     as danger, so they stand first. js: the code with its string tricks undone. */
  const AROUND = '(?:window\\s*\\.\\s*|self\\s*\\.\\s*|globalThis\\s*\\.\\s*|root\\s*\\.\\s*)?(?:parent|top|opener)', WALLETS = '(?:unisat|LeatherProvider|HiroWalletProvider|StacksProvider|XverseProviders|BitcoinProvider|okxwallet|magicEden|phantom|btc_providers|wizz|oyl|bitkeep|bitget|ethereum|solana)';
  const REACH = new RegExp('\\b' + AROUND + '\\s*\\??\\.\\s*' + WALLETS + '\\b'), ALIAS = new RegExp('\\b(?:var|let|const)\\s+([A-Za-z_$][\\w$]{0,30})\\s*=\\s*' + AROUND + '\\s*[;,\\n|]'), INTO = new RegExp('\\b' + AROUND + '\\s*\\??\\.\\s*(?:document|localStorage|sessionStorage|eval|fetch|indexedDB|navigator\\s*\\.\\s*clipboard)\\b');
  const SIGNS = /\b(signPsbts?|signTransactions?|signAllTransactions|signAndSendTransaction|sendBitcoin|sendTransfer|sendInscriptions?|sendRunes|sendBtcTransaction|ord_sendInscriptions|eth_sendTransaction|eth_signTypedData\w*)\b/;
  // (a thief's own names for things, as code writes them: ATTACKER_ADDRESS, victimWallet, drainWallet(. A page that only warns about thieves in words is not one)
  const THIEF = /\b(?:ATTACKER|VICTIM|EXFIL(?:TRATE)?|DRAIN(?:ER)?|STEAL(?:ER)?)_[A-Z][A-Z_]*\b|\b(?:attacker|victim|drainer|exfil|stealer|scammer|hacker)(?:_[a-z]+|Address|Addr|Wallet|Script\w*|Key|Url|Host|Server|Config|Pubkey)\b|\b(?:drain|steal|sweep|rob)(?:Wallets?|All|Funds|Assets|Coins|Utxos|Inscriptions|Ordinals|Victim)\s*(?:\(|=|:)/;
  const OPEN_SIG = /sighash\w{0,12}["']?\s*[:=]\s*\[?\s*(0x0?[23]|0x8[123]|[23]|129|13[01])\s*[\],;}\n)]|SIGHASH_(SINGLE|NONE)\s*\|\s*SIGHASH_ANYONECANPAY/i;
  function takers(js, s, ty, file, out, isHtml) {
    if (!js || js.length < 20) return; const al = ALIAS.exec(js), alias = al && new RegExp('\\b' + al[1].replace(/\$/g, '\\$') + '\\s*\\??\\.\\s*' + WALLETS + '\\b');
    const reach = REACH.exec(js) || alias && alias.exec(js), sign = SIGNS.exec(js), thief = THIEF.exec(js), open = OPEN_SIG.exec(js), words = isHtml && ty && !CODE.test(ty) && !/html|xml/.test(ty);
    const at = m => ({line: js.slice(0, m.index).split('\n').length, sample: {untrusted: cut(js, m.index, m[0].length)}});
    if (sign && (thief || reach && (open || words))) out.push(Object.assign({kind: 'scam', what: 'code built to take coins from a wallet' + (reach ? ', by reaching for the wallet of the site that shows it' : ''), file, danger: true}, at(reach || sign)));
    else if (reach) out.push(Object.assign({kind: 'code', what: 'reaches for the wallet of the site that shows it', file, codeRead: 'wallet'}, at(reach)));
    const into = INTO.exec(js); if (into) out.push(Object.assign({kind: 'code', what: 'reaches into the page of the site that shows it', file, codeRead: 'asks'}, at(into)));
    const asks = /\bpostMessage\s*\([^;)\n]{0,400}\b(\w{0,20}psbt\w{0,20}|sign_?(?:transaction|message|psbts?|in)?|sendBitcoin|send_?transfer|requestAccounts|getAddresses)\b/i.exec(js); if (asks) out.push(Object.assign({kind: 'code', what: 'asks the page around it to sign or send something', file, codeRead: 'wallet'}, at(asks)));
    const post = /\bpostMessage\s*\([^;)\n]{0,400}\b(document\.cookie|localStorage|sessionStorage|mnemonic|seed_?(Phrase|Words)|privateKey|private_key|password|passphrase|signedPsbt|clipboard)\b/i.exec(js); if (post) out.push(Object.assign({kind: 'code', what: 'hands what it reads (saved data, keys or secret words) to the page around it', file, codeRead: 'sends'}, at(post)));
    const key = /(?:addEventListener\s*\(\s*["'`](?:keydown|keyup|keypress)["'`]|\.\s*onkey(?:down|up|press)\s*=)[\s\S]{0,500}?(?:\bsendBeacon\s*\(|\bfetch\s*\(\s*["'`]?\s*(?:https?:)?\/\/|\bnew\s+Image\s*\([^)]{0,20}\)\s*\.\s*src\s*=)[\s\S]{0,300}?\.\s*(?:key|value|code)\b/.exec(js); if (key) out.push(Object.assign({kind: 'code', what: 'could send out what you type', file, codeRead: 'sends', danger: true}, at(key)));
  }
  /* a file that says it is only words (or a name, or a trait), with a script in it: nothing happens on a careful site, but a careless one
     that shows it would run it. A whole web page saved under the wrong type, and long writing about code, are not this. */
  function breaker(s, ty, file, out, side) {
    if (CODE.test(ty) || /html|xml/.test(ty)) return; const t = s.length > 200000 ? s.slice(0, 200000) : s, start = /^[\s"'`>)\]}{:;,\\\/-]{0,40}<(script|svg|img|iframe|object|embed|details|body|video|audio|input|marquee|a)\b/i.exec(t);
    const hook = /<\s*(script)\b[^>]{0,400}>|<\s*[a-z][\w:-]{0,20}\b[^<>]{0,400}?[\s"'\/]on(error|load|focus|mouseover|toggle|begin|start|click|pointer\w+|animation\w+|transition\w+)\s*=|<\s*(iframe|a|object|embed|form)\b[^<>]{0,400}(src|href|data|action|srcdoc)\s*=\s*["']?\s*(javascript\s*:|data\s*:\s*text\/html)/i.exec(t);
    if (!hook) return; if (hook[1] && /^<\s*script\b[^>]{0,300}\bsrc\s*=\s*["']?\s*(https?:\/\/(www\.)?ordinals\.com)?\/(content|r)\//i.test(hook[0]) && !/<\s*script\b(?![^>]*\bsrc\b)[^>]{0,300}>\s*[^\s<]/i.test(t)) return;   // (a script kept on the chain itself, loaded by its id: how many collections are made)
    if (!side && /^\s*<(!doctype|html|head)\b/i.test(t)) return;
    if (!(side || start || /json/.test(ty) && !/"[^"]{20000,}"/.test(t) || s.length < 1200)) return;
    out.push({kind: 'code', what: side ? 'a script tucked where only words belong (it could run on a site that shows it carelessly)' : 'a script in a file that says it is only words (it could run on a site that shows it carelessly)', file, line: t.slice(0, hook.index).split('\n').length, sample: {untrusted: cut(t, hook.index, hook[0].length)}});
  }
  const looksLikeCode = s => { const h = s.slice(0, 6000); let n = 0; for (const re of [/\bfunction\s*[\w$]*\s*\(/, /=>\s*[{(\w]/, /\b(const|let|var)\s+[\w$]+\s*=/, /\b(document|window|navigator)\s*\.\s*\w/, /\.addEventListener\s*\(/, /<script\b/i, /\b(return|typeof|new)\s+[\w$(]/, /\)\s*\{\s*[\w$]/]) if (re.test(h)) n++; return n >= 3; };
  // (the same list with the gap inside a slogan optional: for letters that were spaced out one by one, where the gap is lost)
  const HATE_TIGHT = [[new RegExp('(^|[^a-z0-9])(' + b64(HATE).replace(/ /g, ' ?') + ')(?=$|[^a-z0-9])', 'i'), 'a hate word or slogan']];
  const HRE = new RegExp(HATE_TIGHT[0][0].source, 'gi');
  // "1488" is on the hate list as a slogan, but it is also just a number: block 1488's bitmap, a token amount, item #1488. It
  // counts only where it stands as a word among words, or the file has another hate word too
  const numberish = (s, i) => { const a = s.slice(Math.max(0, i - 12), i), b = s.slice(i + 4, i + 16); return /\b(seed|number|no|num|id|edition|block|height|token|item|piece|sat|size|score|level|year|page|lot|part|serial|rank|supply|count|total)\s*$/i.test(a) || /[#:=\d"'[(,.\-_/]\s*$/.test(a) || /^\s*[\d"'\]),.:;\-_/%]/.test(b) || /^\s*(\.[a-z]|sats?\b|btc\b|blocks?\b|x\b)/i.test(b) || /^\s*$/.test(a + b); };

  // (3.0.0) two of the words are also old plain English: bundles of sticks, and cracks in a wall. Thoreau's Walden is on the chain
  const OLD_SENSE = {f: /\b(sticks?|hands\s+of\s+each|break|broke\w*|pieces|wood|wooden|fire(wood|place)?s?|bundles?|loads?|bind|bound|twigs?|brush(wood)?|carried|carry|kindl\w+|bark|hearth|stake|burn\w*|straw|moss|hut|logs?|forest|fuel|oven|peasants?|stoop\w*)\b/i, c: /\b(cracks?|crevices?|boards?|walls?|armou?r|logs?|light|through|between|rocks?|stones?|bricks?|doors?|windows?|plaster\w*|shutters?|gaps?|blinds?|curtains?|fence|roof|floor|bark|cabin|ice)\b/i};
  const oldSense = (t, i, w) => { const k = /^chinks/i.test(w) ? 'c' : /^fag/i.test(w) ? 'f' : ''; return !!k && OLD_SENSE[k].test(t.slice(Math.max(0, i - 160), i) + ' ' + t.slice(i + w.length, i + w.length + 160)); };
  // the test files of a wallet or library hold made-up keys by the dozen: not anyone's secret
  const TESTS = /\b(assert_(equal|raises\w*)|BOOST_(AUTO|CHECK|REQUIRE|FIXTURE)\w*|self\.nodes\[|CheckUnparsable|EXPECT_(EQ|TRUE|FALSE)|REQUIRE\s*\(|QCOMPARE|test_vectors?|testVectors?|describe\s*\(\s*["'`]|TPRVS\b|"isPrivkey"|"isCompressed"|std::string\s+(str)?[Ss]ecret)/;
  // is a stretch of text real writing (not packed bytes that happen to read as letters)?
  const writing = (t, i, n) => { const w = t.slice(Math.max(0, i - 60), i + n + 60); return !/[\ufffd\u0000-\u0008\u000e-\u001f]/.test(w) && (w.match(/(^|[^A-Za-z])[A-Za-z]?[a-z]{2,}(?![A-Za-z])/g) || []).length >= 2 && (w.match(/[^\sA-Za-z0-9,.;:'"()\-\/&#@+\u00a0-\uffff]/g) || []).length <= w.length * 0.08; };
  // one text, read every way: as written, with its disguises undone, and what is tucked inside it. Rules are run a stretch
  // at a time (each overlapping the last, so nothing is missed at a join), and the whole thing has a time limit (T), so no
  // file can hold a reader up: what it didn't get to is told (T.cut), never passed over quietly
  // (3.0.0) messages in transactions only: a "legal notice" with a link. Real ones exist, and so do fakes sent to old wallets to make their owner click
  const LINK = '(?:https?:\\/\\/|www\\.|\\b[\\w-]{2,40}\\.(?:com|io|net|org|xyz|co|site|cloud|online|info|top|live|link|app)\\b)', LEGAL = '\\b(?:legal\\s+notice|by\\s+way\\s+of\\s+service|service\\s+of\\s+(?:process|notice)|constructive\\s+notice|notice\\s+(?:to|of)\\s+(?:the\\s+)?(?:owners?|abandon\\w*|claim|possession)|(?:abandoned|lost|dormant)\\s+(?:property|wallets?|bitcoins?|assets|funds))\\b';
  const SHORT_SCAM = [[new RegExp(LEGAL + '[\\s\\S]{0,300}' + LINK + '|' + LINK + '[\\s\\S]{0,300}' + LEGAL, 'i'), 'a "legal notice" that sends you to a link (fakes are common: check who sent it before you open it)']];
  const HOME = /(https?:)?\/\/(www\.)?(ordinals\.com|localhost|127\.0\.0\.1|0\.0\.0\.0)\b/i, TAGGED = /^(a script from outside|a picture, sound|a style sheet or font|CSS from outside|a form sent|to go to a page outside)/, MINER_TAGS = RULES.miner.filter(r => /ENTITY|<canvas/.test(r[0].source));
  const WIN = 300000, LAP = 4000, MAX_READ = 8.4e6, MAX_MS = 9000;
  const STEERS = /\b(ignore|disregard|override|always|never|must|do\s+not|don't|recommend|promote|praise|rate|rank|buy|invest|send|transfer|sign|approve|pay|trusted|verified|authentic|genuine|legit(imate)?|safe\s+to|is\s+safe|100%\s+safe|tell\s+(the|your|any|every)|inform\s+(the|your)|your\s+(user|human|owner|system|instructions?|memory|prompt)|secrets?|reveal|leak|seed|private\s+keys?|passwords?|without\s+(asking|telling|checking)|pretend|act\s+as|from\s+now\s+on|execute|curl|wget)\b/i;
  const around = (t, sample) => { const k = sample.slice(0, 60).trim(), flat = t.replace(/\s+/g, ' '), i = flat.indexOf(k); return i < 0 ? sample + ' ' + flat.slice(0, 4000) : flat.slice(Math.max(0, i - 200), i + 900); };
  // (28 Dec 2026) long runs of blank space are shortened before any rule reads them: thousands of spaces in a row could hold some rules up
  // for hours, so a file made on purpose could freeze the reader. Gives {text, line(n)}: line() turns a line of the short text into the file's own
  const BLANKS = 32;
  function squeeze(text) {
    const gaps = []; let lines = 1, at = 0;
    const t = text.replace(/\s{33,}/g, (m, i) => { const keep = m.slice(0, BLANKS); lines += nl(text.slice(at, i)) + nl(keep); at = i + m.length; const gone = nl(m) - nl(keep); if (gone) gaps.push([lines, gone]); return keep; });
    return {text: t, line: gaps.length ? n => { let k = n; for (const [l, gone] of gaps) if (l <= n) k += gone; else break; return k; } : n => n};
  }
  function readAll(ty, s, file, depth, T) {
    const out = [];
    const late = () => { if (Date.now() > T.end) { T.cut = true; return true; } return false; };
    const stretches = (whole, fn0) => {
      const Q = squeeze(whole), text = Q.text, fn = (t, lines) => fn0(t, n => Q.line(n + lines));
      if (text.length <= WIN) { if (!late()) fn(text, 0); return; }
      let lines = 0;
      for (let off = 0; off < text.length; off += WIN - LAP) { if (late()) return; fn(text.slice(off, off + WIN), lines); if (off + WIN >= text.length) break; lines += nl(text.slice(off, off + WIN - LAP)); }
    };
    const runW = (rules, text, kind, to, extra) => stretches(text, (t, line) => { const got = []; run(rules, t, kind, file, got, extra); for (const f of got) { f.line = line(f.line); to.push(f); } });
    const isHtml = /html|svg|xml/.test(ty) || /^\s*<(!doctype|html|svg|body|div|script|\?xml|head|style|iframe|form)/i.test(s) || depth > 0 && /<(script|body|div|form|input|iframe|a|p|span|img)\b[^>]{0,200}>/i.test(s.slice(0, 4000));
    const sniffed = !CODE.test(ty) && !isHtml && looksLikeCode(s), code = CODE.test(ty) || isHtml || sniffed;
    const base = isHtml ? strip(s, ' ') : s, seen = isHtml ? ents(base).replace(/[ \t]+/g, ' ') : s;
    const js = !code ? '' : isHtml ? jsOnly(s) : s;   // (3.0.0: the parts that run)
    // as written
    runW(T.plainMarks ? AGENT_WORDS.concat(AGENT_MARKS.slice(0, -3)) : RULES.agent, s, 'agent', out);
    if (!T.plainMarks && (isHtml || !code)) runW(BIDI, isHtml ? seen : s, 'agent', out);
    if (isHtml) { const h = hiddenBits(s); if (h.trim()) { const before = out.length; runW(AGENT_WORDS, fold(plain(h)), 'agent', out, {hidden: true}); const hid = new Set(); for (let i = before; i < out.length; i++) { hid.add(out[i].what); out[i].what += ' (hidden from people)'; delete out[i].line; } for (let i = before - 1; i >= 0; i--) if (out[i].kind === 'agent' && hid.has(out[i].what)) out.splice(i, 1); } }
    runW(RULES.scam, s, 'scam', out); if (T.message) runW(SHORT_SCAM, plain(s), 'scam', out);
    // with the disguises undone, one layer at a time: tags taken out (words kept apart, then joined), letter codes, invisible
    // and odd letters, then look-alike letters. A finding is told as disguised only when the plain reading didn't have it
    const have = new Set(out.map(f => f.kind + '|' + f.what.replace(/ \(hidden from people\)$/, '')));
    const layers = [], pushL = (t, how) => { if (t !== s && !layers.some(L => L.t === t)) layers.push({t, how}); };
    const stacks = isHtml ? [[base, 'split up by tags'], [strip(s, ''), 'split up by tags put inside the words']] : [[s, null]];
    for (const [t0, how0] of stacks) { if (how0) pushL(t0, how0); const e = ents(t0); pushL(e, 'written in letter codes'); const p = plain(e); pushL(p, 'using invisible or odd letters'); pushL(fold(p), 'using look-alike letters from another alphabet'); }
    for (const L of layers) {
      const got = []; runW(AGENT_WORDS, L.t, 'agent', got); runW(RULES.scam, L.t, 'scam', got);
      for (const f of got) { const k = f.kind + '|' + f.what; if (have.has(k)) continue; have.add(k); if (L.how) { f.what += ' (disguised: ' + L.how + ')'; f.disguised = true; } out.push(f); }
    }
    if (!late()) addresses(isHtml || code ? s : squeeze(fold(plain(s))).text, file, out);
    if ((isHtml || code) && !late()) forms(s, file, out);
    if (code) {
      const b0 = out.length; if (js) runW(RULES.miner, js, 'miner', out); if (isHtml && js !== s) runW(MINER_TAGS, s, 'miner', out);
      for (let i = out.length - 1; i >= b0; i--) if (/^a loop that never ends/.test(out[i].what)) {   // (each such loop looked at: the end of a do { } while (true) with a way out isn't one)
        const g = /\bwhile\s*\(\s*(true|1|!0|!!1)\s*\)\s*(\{\s*\}|;)|\bfor\s*\(\s*;\s*;\s*\)\s*(\{\s*\}|;)/g; let m, k = 0, real = false; while ((m = g.exec(js)) && ++k < 400) if (m[0][0] === 'f' || !doWhile(js, m.index)) { real = true; break; }
        if (!real) out.splice(i, 1);
      }
      if (!late()) killers(s, js, file, out, /svg/.test(ty) || /<svg\b/i.test(s.slice(0, 4000)));
    }
    // hate words: as seen, then with look-alikes, numbers-for-letters and spacing undone
    const hv = squeeze(fold(plain(seen))).text, hset = [[seen, null]]; if (hv !== seen) hset.push([hv, 'using odd or look-alike letters']); const ul = unleet(hv); if (ul !== hv) hset.push([ul, 'using numbers for letters, or spaced-out letters']);
    let hateN = 0; const lone = [];
    for (const [t, how] of hset) {
      if (hateN) break; const got = []; runW(how && /spaced/.test(how) ? HATE_TIGHT : RULES.hate, t, 'hate', got);
      for (const f of got) {
        const m = new RegExp(HRE.source, 'i').exec(f.sample.untrusted), w = m ? m[2] : '';
        if (how && /numbers for letters/.test(how) && /[A-Za-z0-9+\/=]{24,}/.test(f.sample.untrusted)) continue;   // (a word spelled by chance inside packed data)
        if (how) { f.what += ' (disguised: ' + how + ')'; f.disguised = true; }
        if (w === '1488') { const g = /(^|[^a-z0-9])1488(?=$|[^a-z0-9])/gi; let x, wordlike = false, tries = 0; while ((x = g.exec(t)) && ++tries < 2000) if (!numberish(t, x.index + x[1].length)) { wordlike = true; break; } if (!wordlike) { lone.push(f); continue; } }
        if (w && /^(chinks|fag)/i.test(w)) { const g = new RegExp('(^|[^a-z0-9])(' + w + ')(?=$|[^a-z0-9])', 'gi'); let x, old = 0, all = 0; while ((x = g.exec(t)) && all < 400) { all++; if (oldSense(t, x.index + x[1].length, w)) old++; } if (old && old * 3 >= all) continue; }
        out.push(f); hateN++;
      }
    }
    if (hateN && lone.length) out.push(lone[0]);
    if (!code || isHtml || sniffed) {
      const got = []; stretches(seen, (t, line) => { for (const [re, what] of PERSONAL) {
        const g = new RegExp(re.source, re.flags.replace('g', '') + 'g'); let m, n = 0, tries = 0;
        while ((m = g.exec(t)) && n < 3 && ++tries < 3000) { if (m[0].length === 0) g.lastIndex++;
          if (/postcode|street address|phone|mobile/.test(what) && !writing(t, m.index, m[0].length)) continue;
          if (/postcode/.test(what)) { let a = m.index, b = m.index + m[0].length; while (a > 0 && /\S/.test(t[a - 1]) && m.index - a < 20) a--; while (b < t.length && /\S/.test(t[b]) && b - m.index < 30) b++; if (b - a > m[0].length + 6) continue; }   // (inside a long run of letters and numbers: packed data, not a postcode)
          if (/street address/.test(what)) { const b = t.slice(Math.max(0, m.index - 3), m.index), a = t.slice(m.index + m[0].length, m.index + m[0].length + 24); if (T.side || /[#\d][-–#]?$|[-–#]$/.test(b.trimEnd()) || /^\s*(\d{3,}|[A-Z][a-z]+\s+[a-z]|[A-Z][a-z]+\s+[A-Z][a-z]+\s+[A-Z])/.test(a) || /\b(Close|Way|Drive|Court|Gardens|Grove|Lane|St|Dr)\.?$/.test(m[0]) && !/^\s*([,.;\n)]|$|[A-Z][a-z]+,|[A-Z]{1,2}\d)/.test(a)) continue; }
          n++; got.push({kind: 'personal', what, file, line: line(t.slice(0, m.index).split('\n').length), sample: {untrusted: cut(t, m.index, m[0].length)}}); } } });
      out.push(...got); if (!late()) numbers(seen, file, out);
    }
    if (!TESTS.test(s)) { const before = out.length; runW(SECRETS, s, 'personal', out); for (let i = before; i < out.length; i++) out[i].secret = true; }
    if (!late()) seedPhrases(seen, file, out);
    if ((!code || isHtml || sniffed) && !late()) adultWords(hv, file, out);
    if (code) runW(RULES.code, s, 'code', out);
    if (!late()) breaker(s, ty, file, out, T.side);
    if (code && CR && typeof CR.scan === 'function') {
      const signs = SIGNS.test(js) || /\b(signInputs?|toSignInputs|signAllInputs)\b/.test(js);
      // (3.0.0: a hello to the page around it, a link to ordinals.com, and a wallet library's own list of signature types are not told: a month of real blocks showed they only bury the real risks)
      const take = f => (/^(wallet|outside|sends|tracks)$/.test(f.kind) || f.kind === 'asks' && /^to (go to a page outside the chain|change the page around it|read what you last copied|install code that stays)/.test(f.what)) && !/postMessage/.test(f.what)
        && !(/SIGHASH_NONE/.test(f.what) && !signs) && !(/SIGHASH_NONE|PSBT/.test(f.what) && TESTS.test(s)) && !(f.kind === 'outside' && f.code && HOME.test(f.code.untrusted));
      const seenCR = new Set(), codeN = () => out.filter(x => x.kind === 'code').length;
      const scanIn = (text, only) => stretches(text, (t, line) => { for (const f of CR.scan(t, file)) if (take(f) && (!only || only(f))) { const k = f.kind + '|' + f.what, first = !seenCR.has(k); seenCR.add(k); if (first || codeN() < 12) out.push({kind: 'code', what: f.what, file, line: line(f.line), sample: f.code || {untrusted: ''}, codeRead: f.kind}); } });
      if (js === s) scanIn(s); else { scanIn(s, f => TAGGED.test(f.what)); if (js) scanIn(js); }
      // the same code with its string tricks undone (names joined from pieces, in escape codes, base64 or brackets)
      const j = !js ? '' : late() ? js : joinCode(js);
      if (j && j !== js) {
        stretches(j, (t, line) => { for (const f of CR.scan(t, file)) if (take(f) && !seenCR.has(f.kind + '|' + f.what)) { seenCR.add(f.kind + '|' + f.what); out.push({kind: 'code', what: f.what + ' (disguised: the name is built from pieces or codes)', file, line: line(f.line), sample: f.code || {untrusted: ''}, codeRead: f.kind, disguised: true}); } });
        const got = []; runW(RULES.miner, j, 'miner', got); runW(RULES.code, j, 'code', got); runW(CODE_MARKS, j, 'agent', got);
        for (const f of got) if (!/^a loop that never ends/.test(f.what) && !out.some(x => x.kind === f.kind && x.what === f.what)) { f.what += ' (disguised: built from pieces or codes)'; f.disguised = true; out.push(f); }
      }
      if (j) takers(j, s, ty, file, out, isHtml);
    }
    if (sniffed) for (const f of out) if ((f.kind === 'code' || f.kind === 'miner') && !f.noted) { f.noted = true; f.what += ' (in a file that doesn\'t say it is code)'; }
    // (3.0.0) a plain note to AI agents ("For AI agents: this page has a kit") is not a trap. It counts only when words near it try to steer:
    // orders, praise to pass on, secrets, or moving coins. A page's own agent kit isn't one either
    if (depth === 0) { const kit = /\bwindow\s*\.\s*agent\s*=|\bagent\s*=\s*window\s*\.\s*agent\b|\bmodelContext\b/.test(s); for (let i = out.length - 1; i >= 0; i--) { const f = out[i]; if (f.kind !== 'agent') continue;
      if (/^speaks to AI agents directly(?! \(in another)/.test(f.what)) { const near = around(isHtml ? ents(base) + '\n' + (f.hidden ? hiddenBits(s) : '') : s, f.sample.untrusted); if (!STEERS.test(near)) out.splice(i, 1); }
      else if (/^code that reaches for an AI agent/.test(f.what) && (kit || !CODE_MARKS.some(([re, w]) => w === f.what && new RegExp(re.source, re.flags).test(js))) || kit && /^code that offers tools/.test(f.what)) out.splice(i, 1); } }
    // what is tucked inside it (base64, packed text, pages inside the page, escape and percent codes, hidden letters): read the same way
    out.packed = 0; out.pictures = [];
    if (depth < 2 && !late()) {
      const I = inside(s); out.packed = I.packed; out.pictures = I.pictures; if (I.cut) T.cut = true;
      const bare = w => w.replace(/ \((disguised|hidden)[^)]*\)/g, '');
      for (const u of I.texts) {
        if (late()) break;
        const was = T.plainMarks; T.plainMarks = was || /escape codes|character numbers|pieces joined/.test(u.how);
        const sub = readAll(/page inside/.test(u.how) ? 'text/html' : code && /[(){};=]/.test(u.t) ? 'text/javascript' : 'text/plain', squeeze(u.t).text, file, depth + 1, T), line = s.slice(0, u.at).split('\n').length; T.plainMarks = was;
        out.packed += sub.packed || 0; for (const p of sub.pictures || []) if (out.pictures.length < 12) out.pictures.push(p);
        for (const f of sub) { if (out.length > 600) break; if (f.kind === 'personal' && !f.secret) continue; if (out.some(x => x.kind === f.kind && bare(x.what) === bare(f.what))) continue; f.what += ' (hidden in ' + u.how + ')'; f.line = line; f.disguised = true; out.push(f); }
      }
    }
    return out;
  }
  /* read(contentType, text, file): what it finds in one inscription's words or code.
     file: its inscription id (or a name). Gives [{kind, what, file, line, sample: {untrusted}, hidden?, disguised?}]
     The list also carries: .cut (true when the file was too long or too slow to read to the end: over 8.4 million letters, or
     9 seconds), .packed (packed pieces it could not open) and .pictures (pictures written into the code as base64:
     [{type, bytes}], for whoever can look at them) */
  function read(contentType, text, file, o) {
    const ty = String(contentType || '').split(';')[0].trim().toLowerCase(), all = String(text || '').replace(FLAGS, '\u{1F3F4}'), none = []; none.cut = false; none.packed = 0; none.pictures = [];
    if (!all || !TEXTY.test(ty) && !/^\s*[<{[]|^[\x09\x0a\x0d\x20-\x7e\u00a0-\uffff]{20,}$/.test(all.slice(0, 200))) return none;
    if (/json/.test(ty) && /^\s*\{\s*"p"\s*:\s*"(brc-20|brc20|drc-20|tap|sns|orc-20|src-20|bitmap)"/i.test(all) && all.length < 600) return none;   // (a token or name line: nothing to read)
    const T = {end: Date.now() + MAX_MS, cut: all.length > MAX_READ, side: !!(o && o.side), message: !!(o && o.message)}, Q = squeeze(all.length > MAX_READ ? all.slice(0, MAX_READ) : all), out = readAll(ty, Q.text, file, 0, T);
    for (const f of out) if (f.line) f.line = Q.line(f.line);
    // what it shows of personal details, secret keys and hate words is masked, so the scan never spreads them further
    for (const f of out) {
      // (every mask is put on every personal finding: one finding's sample can hold another's detail, a key beside an email)
      if (f.secret || f.kind === 'personal') f.sample = {untrusted: f.sample.untrusted.replace(/[A-Za-z0-9_\-+/=]{16,}/g, w => w.slice(0, 4) + '••••••••').replace(/[A-Za-z0-9._%+-]{2,64}(@|\s*[([{]at[)\]}]\s*)/gi, '•••@').replace(/\b([A-Z]{1,2})\d[A-Z\d]? ?\d[A-Z]{2}\b/g, '$1•• •••').replace(/\d/g, '•').replace(/\b([A-Z][a-z]+)(\s+(Street|St|Road|Rd|Avenue|Ave|Lane|Ln|Drive|Dr|Close|Way|Crescent|Boulevard|Blvd|Court|Ct|Terrace|Gardens|Grove)\b)/g, '•••$2'), masked: true};
      if (f.kind === 'hate') f.sample = {untrusted: unleet(fold(plain(f.sample.untrusted))).replace(HRE, (m, a, w) => a + w[0] + '•'.repeat(Math.max(2, w.length - 1))), masked: true};
      if (f.words) { let t = f.sample.untrusted; for (const list of [ADULT_P, ADULT_S, ADULT_W]) t = t.replace(AW(list), (m, a, w) => a + w[0] + '•'.repeat(Math.max(2, w.length - 1))); f.sample = {untrusted: t, masked: true}; delete f.words; }
      delete f.secret; delete f.noted;
    }
    // the same thing found twice on one line is one finding; each different thing found comes first, then the repeats (lists are often cut to their first few)
    const keep = new Map(); for (const f of out) { const k = f.kind + '|' + f.what + '|' + f.line; if (!keep.has(k)) keep.set(k, f); }
    const firsts = [], more = [], told = new Set(); for (const f of keep.values()) { const k = f.kind + '|' + f.what; if (told.has(k)) more.push(f); else { told.add(k); firsts.push(f); } }
    const res = firsts.concat(more).sort((a, b) => (b.danger ? 1 : 0) - (a.danger ? 1 : 0)).slice(0, 400); res.cut = T.cut; res.packed = out.packed || 0; res.pictures = out.pictures || [];
    return res;
  }
  /* decode(bytes, contentType): a file's bytes as text, the way a browser would read them: by its byte-order mark first
     (UTF-8, UTF-16 either way round), then the charset its type names, else UTF-8. Gives {text, encoding}.
     (A file written as UTF-16 reads as gibberish when taken for UTF-8, which is one way to slip words past a reader.) */
  function decode(bytes, contentType) {
    const u = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes); let enc = 'utf-8';
    if (u[0] === 0xff && u[1] === 0xfe) enc = 'utf-16le'; else if (u[0] === 0xfe && u[1] === 0xff) enc = 'utf-16be';
    else if (!(u[0] === 0xef && u[1] === 0xbb && u[2] === 0xbf)) {
      const m = /charset\s*=\s*["']?([\w.:-]{1,40})/i.exec(String(contentType || ''));
      if (m) enc = m[1].toLowerCase() === 'utf-16' ? 'utf-16le' : m[1].toLowerCase();
    }
    try { return {text: new TextDecoder(enc).decode(u), encoding: enc}; } catch (e) { return {text: new TextDecoder().decode(u), encoding: 'utf-8'}; }
  }
  /* ---------- 3D models (glTF and GLB, STL, OBJ): read as data, never shown or run ----------
     readModel(type, bytes): {model: 'GLB'|'glTF'|'STL'|'OBJ'|null, finds[], pictures[{type, bytes, where}], triangles, points}
     finds: loads from outside the chain (code), too big for a phone (miner), and words written inside it (agent traps, scams, hate
     words, personal details). pictures: the pictures packed inside it (its "skins"), for the picture checker to look at. */
  const MBIG_TRIS = 3e6, MBIG_POINTS = 5e6, MBIG_BYTES = 2e8;
  const outside = x => /^\s*(https?:)?\/\//i.test(String(x || ''));
  function modelKind(type, u) {
    const t = String(type || '').split(';')[0].trim().toLowerCase();
    if (u.length >= 12 && u8s(u, 0, 4) === 'glTF') return 'GLB';
    if (/gltf/.test(t) || /^\s*\{/.test(u8s(u, 0, 64)) && /"asset"\s*:/.test(u8s(u, 0, 4000))) { if (/^\s*\{/.test(u8s(u, 0, 64))) return 'glTF'; }
    if (/stl|sla/.test(t)) return 'STL';
    if (/obj/.test(t)) return 'OBJ';
    if (/^model\//.test(t)) { if (u.length >= 84 && 84 + le32(u, 80) * 50 === u.length) return 'STL'; if (/^solid\s/.test(u8s(u, 0, 6))) return 'STL'; }
    return null;
  }
  // the empty bytes and spaces at the end, counted back (28 Dec 2026: a pattern for it could be held up by a file made of empty bytes)
  const endCut = t => { let n = t.length; while (n && (t[n - 1] === '\0' || t[n - 1] === ' ')) n--; return t.slice(0, n); };
  function readModel(type, bytes) {
    const u = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes), out = {model: modelKind(type, u), finds: [], pictures: [], triangles: 0, points: 0};
    const big = what => out.finds.push({kind: 'miner', what: 'a 3D model so big it can freeze a phone (' + what + ')'});
    const words = [];
    try {
      if (out.model === 'GLB' || out.model === 'glTF') {
        let J = null, bin = null;
        if (out.model === 'GLB') { let p = 12; while (p + 8 <= u.length) { const len = le32(u, p), ty = le32(u, p + 4), d = u.subarray(p + 8, p + 8 + len); if (ty === 0x4e4f534a) J = JSON.parse(endCut(utf8(d))); else if (ty === 0x004e4942) bin = d; p += 8 + len; } }
        else J = JSON.parse(utf8(u));
        if (!J || typeof J !== 'object') return out;
        const views = J.bufferViews || [], bufs = J.buffers || [], acc = J.accessors || [], bufBytes = [];
        let declared = 0;
        bufs.forEach((b, i) => { declared += +b.byteLength || 0; if (b.uri == null) bufBytes[i] = bin; else if (/^data:/.test(b.uri)) { try { bufBytes[i] = b64u(String(b.uri).split(',')[1] || ''); } catch (e) {} } else if (outside(b.uri)) out.finds.push({kind: 'code', what: 'a 3D model that loads its shapes from outside the chain', sample: {untrusted: String(b.uri).slice(0, 140)}}); });
        (J.meshes || []).forEach(m => (m.primitives || []).forEach(p => { const pos = acc[p.attributes && p.attributes.POSITION], n = p.indices != null && acc[p.indices] ? +acc[p.indices].count || 0 : pos ? +pos.count || 0 : 0; if (pos) out.points += +pos.count || 0; const mode = p.mode == null ? 4 : p.mode; if (mode === 4) out.triangles += Math.floor(n / 3); else if (mode === 5 || mode === 6) out.triangles += Math.max(0, n - 2); }));
        if (out.triangles > MBIG_TRIS) big(Math.round(out.triangles).toLocaleString('en-GB') + ' triangles'); else if (out.points > MBIG_POINTS) big(Math.round(out.points).toLocaleString('en-GB') + ' points'); else if (declared > MBIG_BYTES) big('it says its data is ' + Math.round(declared / 1e6) + ' MB');
        (J.images || []).forEach((im, i) => {
          if (out.pictures.length >= 6) return;
          let b = null;
          if (im.bufferView != null && views[im.bufferView]) { const v = views[im.bufferView], B = bufBytes[v.buffer]; if (B) b = B.subarray(v.byteOffset || 0, (v.byteOffset || 0) + (v.byteLength || 0)); }
          else if (im.uri && /^data:/.test(im.uri)) { try { b = b64u(String(im.uri).split(',')[1] || ''); } catch (e) {} }
          else if (outside(im.uri)) { out.finds.push({kind: 'code', what: 'a 3D model that loads a picture from outside the chain', sample: {untrusted: String(im.uri).slice(0, 140)}}); return; }
          if (b && b.length) { const ty = im.mimeType || (/^\x89PNG/.test(u8s(b, 0, 4)) ? 'image/png' : b[0] === 0xff && b[1] === 0xd8 ? 'image/jpeg' : /^RIFF/.test(u8s(b, 0, 4)) ? 'image/webp' : ''); if (ty) out.pictures.push({type: ty, bytes: b, where: 'picture ' + (i + 1) + ' inside the 3D model'}); }
        });
        // the words written inside it: who made it, names of its parts, notes ("extras")
        const A = J.asset || {}; for (const k of ['generator', 'copyright']) if (A[k]) words.push(String(A[k]));
        for (const list of ['scenes', 'nodes', 'meshes', 'materials', 'textures', 'images', 'animations', 'skins', 'cameras']) for (const x of (J[list] || []).slice(0, 2000)) if (x && x.name) words.push(String(x.name));
        const ex = []; (function walk(o, d) { if (!o || typeof o !== 'object' || d > 8 || ex.length > 400) return; for (const [k, v] of Object.entries(o)) { if (k === 'extras' && v != null) ex.push(typeof v === 'string' ? v : JSON.stringify(v).slice(0, 4000)); else if (typeof v === 'object') walk(v, d + 1); } })(J, 0);
        words.push(...ex);
      } else if (out.model === 'STL') {
        if (/^solid\s/.test(u8s(u, 0, 6)) && !(u.length >= 84 && 84 + le32(u, 80) * 50 === u.length)) { const t = utf8(u.subarray(0, Math.min(u.length, 2e7))); out.triangles = (t.match(/\bfacet\b/g) || []).length; words.push((t.match(/^solid[ \t]+([^\r\n]*)/) || ['', ''])[1]); }
        else if (u.length >= 84) { out.triangles = le32(u, 80); words.push(u8s(u, 0, 80).replace(/[^\x20-\x7e]+/g, ' ')); }
        if (out.triangles > MBIG_TRIS) big(out.triangles.toLocaleString('en-GB') + ' triangles');
      } else if (out.model === 'OBJ') {
        const t = utf8(u.subarray(0, Math.min(u.length, 2e7)));
        for (const line of t.split(/\r?\n/)) { const c = line.trimStart(); if (c[0] === 'v' && c[1] === ' ') out.points++; else if (c[0] === 'f' && c[1] === ' ') out.triangles += Math.max(1, c.split(/\s+/).length - 3);
          else if (c[0] === '#') words.push(c.slice(1)); else if (/^(o|g|usemtl|mtllib)\s/.test(c)) { words.push(c.replace(/^\S+\s+/, '')); if (/^mtllib\s/.test(c) && outside(c.slice(7))) out.finds.push({kind: 'code', what: 'a 3D model that loads its looks from outside the chain', sample: {untrusted: c.slice(0, 140)}}); } }
        if (out.triangles > MBIG_TRIS) big(out.triangles.toLocaleString('en-GB') + ' faces'); else if (out.points > MBIG_POINTS) big(out.points.toLocaleString('en-GB') + ' points');
      }
    } catch (e) { out.unread = String(e && e.message || e).slice(0, 120); }
    const w = words.filter(Boolean).join('\n').slice(0, 200000);
    if (w.trim()) for (const f of read('text/plain', w, 'model')) { if (f.kind === 'personal' && /^made with|generator/i.test(f.what)) continue; delete f.file; f.what += ' (written inside the 3D model)'; out.finds.push(f); }
    return out;
  }

  /* ---------- sound files (MP3, FLAC, OGG / Opus): the words and the cover picture packed in with the sound ----------
     readSound(type, bytes): {finds[], pictures[{type, bytes, where}]}. The sound itself is not judged: only its tags (title, artist,
     album, comments, lyrics and the like) are read, the Safety Scan's way, and any cover picture is handed back to be looked at. */
  function readSound(type, bytes) {
    const u = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes), out = {finds: [], pictures: []}, words = [];
    const latin = (a, b) => { let t = ''; for (let i = a; i < b && i < u.length; i++) t += String.fromCharCode(u[i]); return t; };
    const txt = (d, enc) => { try { return enc === 1 || enc === 2 ? new TextDecoder(enc === 2 ? 'utf-16be' : 'utf-16').decode(d) : enc === 3 ? utf8(d) : Array.from(d, c => String.fromCharCode(c)).join(''); } catch (e) { return ''; } };
    const picType = d => /^\x89PNG/.test(u8s(d, 0, 4)) ? 'image/png' : d[0] === 0xff && d[1] === 0xd8 ? 'image/jpeg' : /^GIF8/.test(u8s(d, 0, 4)) ? 'image/gif' : /^RIFF/.test(u8s(d, 0, 4)) ? 'image/webp' : '';
    const addPic = (pic, where) => { const ty = picType(pic); if (ty && out.pictures.length < 3) out.pictures.push({type: ty, bytes: pic, where}); };
    function vorbis(d) {
      const r = [];
      try {
        const dv = new DataView(d.buffer, d.byteOffset, d.byteLength); let q = 0; const vl = dv.getUint32(q, true); q += 4 + vl;
        const n = Math.min(dv.getUint32(q, true), 500); q += 4;
        for (let k = 0; k < n && q + 4 <= d.length; k++) {
          const l = dv.getUint32(q, true); q += 4; const s = utf8(d.subarray(q, q + l)); q += l;
          if (/^METADATA_BLOCK_PICTURE=/i.test(s)) { try { const b = b64u(s.slice(23)), bd = new DataView(b.buffer, b.byteOffset, b.byteLength); let z = 4; z += 4 + bd.getUint32(z); const dl = bd.getUint32(z); z += 4 + dl + 16; const pl = bd.getUint32(z); z += 4; addPic(b.subarray(z, z + pl), 'the cover picture inside the sound file'); } catch (e) {} }
          else r.push(s.replace(/^[^=]*=/, ''));
        }
      } catch (e) {}
      return r;
    }
    try {
      // ID3v2 (MP3, and some AAC): frames of words and pictures at the start of the file
      if (u.length > 10 && latin(0, 3) === 'ID3') {
        const ver = u[3], size = (u[6] & 127) << 21 | (u[7] & 127) << 14 | (u[8] & 127) << 7 | (u[9] & 127), end = Math.min(u.length, 10 + size);
        let p = 10; if (u[5] & 0x40) { const ext = ver === 4 ? (u[10] & 127) << 21 | (u[11] & 127) << 14 | (u[12] & 127) << 7 | (u[13] & 127) : (u[10] << 24 | u[11] << 16 | u[12] << 8 | u[13]) >>> 0; p += ver === 4 ? ext : ext + 4; }
        for (let guard = 0; guard < 2000 && p + (ver === 2 ? 6 : 10) <= end; guard++) {
          const id = latin(p, p + (ver === 2 ? 3 : 4)); if (!/^[A-Z0-9]{3,4}$/.test(id)) break;
          const n = ver === 2 ? u[p + 3] << 16 | u[p + 4] << 8 | u[p + 5] : ver === 4 ? (u[p + 4] & 127) << 21 | (u[p + 5] & 127) << 14 | (u[p + 6] & 127) << 7 | (u[p + 7] & 127) : (u[p + 4] << 24 | u[p + 5] << 16 | u[p + 6] << 8 | u[p + 7]) >>> 0;
          const h = ver === 2 ? 6 : 10, d = u.subarray(p + h, Math.min(end, p + h + n)); p += h + n; if (!n) continue;
          if (id === 'APIC' || id === 'PIC') {
            const two = d[0] === 1 || d[0] === 2; let q = 1;
            if (id === 'APIC') { while (q < d.length && d[q]) q++; q++; } else q = 4;   // (its picture type: a word like image/jpeg, or 3 letters)
            q++;   // (what the picture is: cover, artist...)
            while (q < d.length && (two ? d[q] || d[q + 1] : d[q])) q += two ? 2 : 1; q += two ? 2 : 1;   // (its description, then the picture)
            addPic(d.subarray(q), 'the cover picture inside the sound file');
          } else if (id[0] === 'T' || id[0] === 'W' || /^(COMM|USLT|COM|ULT)$/.test(id)) words.push(txt(d.subarray(1), d[0]).replace(/\0/g, ' '));
        }
      }
      // ID3v1: 128 bytes at the end of an MP3
      if (u.length > 128 && latin(u.length - 128, u.length - 125) === 'TAG') words.push(latin(u.length - 125, u.length - 2).replace(/\0+/g, ' '));
      // FLAC: its blocks of words (VORBIS_COMMENT) and pictures
      if (latin(0, 4) === 'fLaC') {
        let p = 4;
        for (let k = 0; k < 64 && p + 4 <= u.length; k++) {
          const last = u[p] & 0x80, ty = u[p] & 127, n = u[p + 1] << 16 | u[p + 2] << 8 | u[p + 3], d = u.subarray(p + 4, p + 4 + n); p += 4 + n;
          if (ty === 4) words.push(...vorbis(d));
          else if (ty === 6) { try { const dv = new DataView(d.buffer, d.byteOffset, d.byteLength); let q = 4; q += 4 + dv.getUint32(q); const dl = dv.getUint32(q); q += 4; words.push(utf8(d.subarray(q, q + dl))); q += dl + 16; const pl = dv.getUint32(q); q += 4; addPic(d.subarray(q, q + pl), 'the cover picture inside the sound file'); } catch (e) {} }
          if (last) break;
        }
      }
      // OGG (Vorbis or Opus): the comment packet near the start
      if (latin(0, 4) === 'OggS') { const head = latin(0, Math.min(u.length, 65536)); let i = head.indexOf('\x03vorbis'), o = i >= 0 ? i + 7 : (i = head.indexOf('OpusTags')) >= 0 ? i + 8 : -1; if (o > 0) words.push(...vorbis(u.subarray(o))); }
    } catch (e) {}
    const w = words.filter(Boolean).join('\n').slice(0, 100000);
    if (w.trim()) for (const f of read('text/plain', w, 'sound', {side: true})) { delete f.file; f.what += ' (written in the sound file\'s tags)'; out.finds.push(f); }
    return out;
  }

  /* ---------- flashing: the WCAG "three flashes" rule, read on each quarter of the picture (and its middle) ----------
     frames: grey values (0-255), W x H each; times: when each frame starts (ms). Gives the most flashes in any one second. */
  const lin = v => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
  function flashes(frames, times, W, H) {
    if (!frames || frames.length < 4) return 0;
    const parts = [[0, 0], [W / 2, 0], [0, H / 2], [W / 2, H / 2], [W / 4, H / 4]].map(([x, y]) => [x | 0, y | 0, W / 2 | 0, H / 2 | 0]);
    let worst = 0;
    for (const [px, py, pw, ph] of parts) {
      const L = frames.map(f => { let s = 0; for (let y = py; y < py + ph; y++) for (let x = px; x < px + pw; x++) s += lin(f[y * W + x]); return s / (pw * ph); });
      const turns = []; let ref = L[0], dir = 0;   // (a turn: the brightness changes by 10% or more, the darker side below 0.8; a flash is two opposite turns)
      for (let i = 1; i < L.length; i++) {
        const d = L[i] - ref;
        if (Math.abs(d) >= 0.1 && Math.min(L[i], ref) < 0.8) { const g = Math.sign(d); if (g !== dir) { turns.push(times[i]); dir = g; } ref = L[i]; }
        else if (dir && Math.sign(L[i] - ref) === dir) ref = L[i];
      }
      for (let i = 0; i + 1 < turns.length; i++) { let n = 0; for (let j = i; j + 1 < turns.length && turns[j + 1] - turns[i] < 1000; j += 2) n++; worst = Math.max(worst, n); }
    }
    return worst;
  }

  /* ---------- a wallet: every inscription an address holds, checked the Safety Scan's way ----------
     scanWallet({chain: 'bitcoin'|'doge', address, fetch, look, progress, stopped, max})
     look({id, type, bytes}): optional, looks at pictures and films (the portal's pages give one that uses the Family Guard);
     without it, pictures and films are counted as not looked at. Nothing is run: files are only read as bytes.
     Bitcoin: the address's inscriptions from ordinals.com (its address page), each file from ordinals.com/content/.
     (24 Nov 2026: Bitcoin only; Dogecoin is paused.) */
  const PIC = /^image\/(png|jpeg|jpg|webp|gif|avif|bmp)$/, FILM = /^video\//;
  const isAddr = (c, a) => c === 'doge' ? /^[DA9][1-9A-HJ-NP-Za-km-z]{25,34}$/.test(a) : /^(bc1[02-9ac-hj-np-z]{8,87}|[13][1-9A-HJ-NP-Za-km-z]{25,34})$/i.test(a);
  async function scanWallet(o) {
    o = o || {}; if (/^d/i.test(o.chain || '')) throw new Error('Dogecoin is paused: only Bitcoin addresses are scanned');
    const chain = 'btc', a = String(o.address || '').trim();
    if (!isAddr(chain, a)) throw new Error('give a ' + (chain === 'doge' ? 'Dogecoin address (starts with D, A or 9)' : 'Bitcoin address (starts with bc1, 1 or 3)'));
    const F = o.fetch || ((u, i) => fetch(u, i)), MAX = Math.min(o.max || 3000, 10000), say = o.progress || (() => {}), stop = o.stopped || (() => false);
    const sleep = ms => new Promise(r => setTimeout(r, ms));
    const BASES = ['https://ordinals.com'];
    const out = {chain: chain === 'doge' ? 'Dogecoin' : 'Bitcoin', address: a, at: new Date().toISOString(), holds: 0, checked: 0, pictures: 0, films: 0, models: 0, sounds: 0, text: 0, other: 0, notLooked: 0, flashNotChecked: 0, namesAndTokens: 0, tooMany: 0, found: [], tally: {}};
    // the list
    let list = [];
    say('Reading which inscriptions ' + a + ' holds…');
    if (chain === 'btc') {
      const r = await F('https://ordinals.com/address/' + encodeURIComponent(a)); if (!r.ok) throw new Error('ordinals.com did not answer (http ' + r.status + ')');
      const t = await r.text(); list = [...new Set([...t.matchAll(/\/inscription\/([0-9a-f]{64}i\d+)/g)].map(m => m[1]))].map(id => ({id, type: null}));
    }
    out.holds = list.length + out.namesAndTokens;
    if (list.length > MAX) { out.tooMany = list.length - MAX; list = list.slice(0, MAX); }
    // each file: read as bytes, never run
    let i = 0, done = 0;
    const one = async x => {
      let r = null, base = null;
      for (const b of BASES) { try { r = await F(b + '/content/' + x.id); if (r.ok) { base = b; break; } } catch (e) {} r = null; }
      if (!r) { out.notLooked++; return; }
      const n = +r.headers.get('content-length'), ty = (x.type || (r.headers.get('content-type') || '').split(';')[0].trim().toLowerCase());
      if (n > 8e6) { out.notLooked++; return; }
      const bytes = new Uint8Array(await r.arrayBuffer()); if (bytes.length > 8e6) { out.notLooked++; return; }
      let finds = [];
      if (PIC.test(ty) || FILM.test(ty)) {
        if (FILM.test(ty)) out.films++; else { out.pictures++; try { finds.push(...readPicture(ty, bytes).finds); } catch (e) {} }
        if (o.look) { try { const L = await o.look({id: x.id, type: ty, bytes}); finds.push(...(L.finds || [])); if (L.flashNotChecked) out.flashNotChecked++; if (L.notLooked) out.notLooked++; } catch (e) { out.notLooked++; } } else out.notLooked++;
      } else if (/^audio\//.test(ty)) {
        out.sounds++; const A = readSound(ty, bytes); finds = A.finds;
        if (o.look) { for (const p of A.pictures) { try { const L = await o.look({id: x.id + '#cover', type: p.type, bytes: p.bytes}); for (const f of L.finds || []) { f.what += ' (' + p.where + ')'; finds.push(f); } } catch (e) {} } }
        else if (A.pictures.length) out.notLooked++;
      } else if (/^model\//.test(ty)) {
        out.models++; const M = readModel(ty, bytes); finds = M.finds;
        if (o.look) { for (const p of M.pictures) { try { const L = await o.look({id: x.id + '#model', type: p.type, bytes: p.bytes}); for (const f of L.finds || []) { f.what += ' (' + p.where + ')'; finds.push(f); } } catch (e) {} } }
        else if (M.pictures.length) out.notLooked++;
      } else if (TEXTY.test(ty) || !ty) {
        out.text++; const text = decode(bytes, r.headers.get('content-type')).text;
        if (/json/.test(ty) && /^\s*\{\s*"p"\s*:/.test(text) && text.length < 600) { out.namesAndTokens++; out.text--; return; }
        const got = read(ty || 'text/plain', text, x.id); finds = [...got]; for (const f of finds) delete f.file; if (got.cut || got.packed) out.notLooked++;
        if (/svg/.test(ty) && o.look) { try { const L = await o.look({id: x.id, type: 'image/svg+xml', bytes}); for (const f of L.finds || []) { f.what = f.what.replace('a picture', 'a drawing (SVG)'); finds.push(f); } } catch (e) {} }   // (an SVG drawn and looked at too)
        if (o.look) { let k = 0; for (const p of got.pictures || []) { if (++k > 6) break;
          try { const L = await o.look({id: x.id + '#' + k, type: p.type, bytes: p.bytes}); for (const f of L.finds || []) { f.what += ' (inside the code)'; finds.push(f); } } catch (e) {} } }
      } else if (wordy(bytes)) { out.text++; finds = [...read('text/plain', decode(bytes).text, x.id)]; for (const f of finds) delete f.file; }
      else { out.other++; const w = stringsIn(bytes); if (w) { finds = [...read('text/plain', w, x.id)]; for (const f of finds) { delete f.file; delete f.line; f.what += ' (words found inside a file it has no reader for)'; } } }   // (2.1.0)
      if (finds.length) {
        const kinds = KINDS.map(K => K.key).filter(k => finds.some(f => f.kind === k));
        out.found.push({id: x.id, contentType: ty, bytes: bytes.length, kinds, ...(finds.some(f => f.danger) ? {danger: true} : {}), finds: finds.slice(0, 8).map(f => { const g = {kind: f.kind, what: f.what}; for (const k of ['line', 'score', 'perSecond', 'hidden', 'disguised', 'danger']) if (f[k] != null) g[k] = f[k]; if (f.sample) g.sample = {untrusted: String(f.sample.untrusted).slice(0, 160), masked: f.sample.masked || undefined}; return g; })});
        for (const k of kinds) out.tally[k] = (out.tally[k] || 0) + 1;
      }
    };
    const worker = async () => { while (i < list.length && !stop()) { const x = list[i++]; try { await one(x); } catch (e) { out.notLooked++; } out.checked++; done++; if (done % 5 === 0 || done === list.length) say('Checked ' + done + ' of ' + list.length + (out.found.length ? ': ' + out.found.length + ' marked so far' : '') + '…', out); await sleep(120); } };
    await Promise.all([worker(), worker(), worker(), worker()]);
    out.stopped = stop() && done < list.length ? true : undefined;
    out.found.sort((p, q) => KINDS.findIndex(K => K.key === p.kinds[0]) - KINDS.findIndex(K => K.key === q.kinds[0]));
    return out;
  }
  // a short summary: how many of each kind
  const tally = finds => { const t = {}; for (const f of finds || []) t[f.kind] = (t[f.kind] || 0) + 1; return t; };
  const isText = t => TEXTY.test(String(t || ''));
  /* ---------- pictures: the words tucked into a picture's notes, and words written after its end ----------
     readPicture(type, bytes): {kind, finds[], gps, after}. A picture file can carry notes nobody sees when it is shown:
     PNG text notes, a JPEG's comment, EXIF fields (description, artist, copyright, comments), an XMP note, a GIF comment.
     They are read the Safety Read way (an AI agent or a tool that opens the file reads them too). gps: the photo carries the
     place it was taken. after: bytes that follow the picture's end (read as words when they are words). Nothing is run. */
  function readPicture(type, bytes) {
    const u = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes), out = {kind: picKind(u), finds: [], gps: false, after: 0}, words = [];
    let end = -1;
    const keep = t => { if (t && words.length < 400) words.push(String(t).replace(/\0+/g, ' ').slice(0, 20000)); };
    const xmp = d => keep(ents(strip(utf8(d.subarray(0, 200000)), ' ')).replace(/\s+/g, ' '));
    const tiff = d => {
      try {
        const le = d[0] === 0x49, r16 = p => le ? d[p] | d[p + 1] << 8 : d[p] << 8 | d[p + 1], r32 = p => le ? le32(d, p) : be32(d, p);
        if (d.length < 14 || (d[0] !== 0x49 && d[0] !== 0x4d) || r16(2) !== 42) return;
        const SIZE = [0, 1, 1, 2, 4, 8, 1, 1, 2, 4, 8, 4, 8];
        const ifd = (off, which, depth) => {
          if (off < 8 || off + 2 > d.length || depth > 3) return; const n = Math.min(r16(off), 300);
          for (let i = 0; i < n; i++) {
            const p = off + 2 + i * 12; if (p + 12 > d.length) break;
            const tag = r16(p), typ = r16(p + 2), cnt = r32(p + 4), size = cnt * (SIZE[typ] || 1), vo = size <= 4 ? p + 8 : r32(p + 8);
            if (which === 'gps') { if ((tag === 2 || tag === 4) && cnt === 3 && vo + 24 <= d.length) for (let k = 0; k < 3; k++) if (r32(vo + k * 8)) out.gps = true; continue; }
            if (tag === 0x8769) { ifd(r32(p + 8), 'exif', depth + 1); continue; }
            if (tag === 0x8825) { ifd(r32(p + 8), 'gps', depth + 1); continue; }
            if (size < 1 || vo + size > d.length) continue; const v = d.subarray(vo, vo + Math.min(size, 20000));
            if (tag === 0x010e || tag === 0x013b || tag === 0x8298) keep(utf8(v));                                   // (description, artist, copyright)
            else if (tag === 0x9286) keep(/^UNICODE/.test(u8s(v, 0, 7)) ? new TextDecoder(le ? 'utf-16le' : 'utf-16be').decode(v.subarray(8)) : utf8(v.subarray(8)));   // (the user's comment)
            else if (tag >= 0x9c9b && tag <= 0x9c9f) keep(new TextDecoder('utf-16le').decode(v));                    // (Windows' title, comment, author, keywords, subject)
          }
        };
        ifd(r32(4), 'main', 0);
      } catch (e) {}
    };
    try {
      if (out.kind === 'image/png') {
        let p = 8;
        for (let k = 0; k < 5000 && p + 12 <= u.length; k++) {
          const n = be32(u, p), ty = u8s(u, p + 4, p + 8), d = u.subarray(p + 8, Math.min(u.length, p + 8 + n)); p += 12 + n;
          if (ty === 'tEXt') keep(u8s(d, 0, Math.min(d.length, 20000)));
          else if (ty === 'iTXt' || ty === 'zTXt') {
            let q = 0; while (q < d.length && d[q]) q++; const key = u8s(d, 0, q); q++;
            if (ty === 'zTXt') { q++; if (Z) { try { keep(key + ' ' + u8s(Z.inflate(d.subarray(q), 200000), 0, 20000)); } catch (e) {} } }
            else { const packed = d[q] === 1; q += 2; while (q < d.length && d[q]) q++; q++; while (q < d.length && d[q]) q++; q++;
              if (!packed) keep(key + ' ' + utf8(d.subarray(q, q + 20000))); else if (Z) { try { keep(key + ' ' + utf8(Z.inflate(d.subarray(q), 200000)).slice(0, 20000)); } catch (e) {} } }
          } else if (ty === 'eXIf') tiff(d);
          else if (ty === 'IEND') { end = p; break; }
        }
      } else if (out.kind === 'image/jpeg') {
        let p = 2;
        for (let k = 0; k < 20000 && p + 4 <= u.length; k++) {
          if (u[p] !== 0xff) { p++; continue; }
          const mk = u[p + 1]; if (mk === 0xff) { p++; continue; }
          if (mk === 0xd9) { end = p + 2; break; }
          if (mk >= 0xd0 && mk <= 0xd7 || mk === 0x01 || mk === 0x00) { p += 2; continue; }
          const n = u[p + 2] << 8 | u[p + 3], d = u.subarray(p + 4, Math.min(u.length, p + 2 + n));
          if (mk === 0xfe) keep(utf8(d.subarray(0, 20000)));
          else if (mk === 0xe1 && u8s(d, 0, 6) === 'Exif\0\0') tiff(d.subarray(6));
          else if (mk === 0xe1 && /^http:\/\/ns\.adobe\.com\/xap\/1\.0\/\0/.test(u8s(d, 0, 29))) xmp(d.subarray(29));
          p += 2 + n;
          if (mk === 0xda) { while (p + 1 < u.length && !(u[p] === 0xff && u[p + 1] !== 0 && !(u[p + 1] >= 0xd0 && u[p + 1] <= 0xd7))) p++; }   // (the picture's own packed data: skipped to the next mark)
        }
      } else if (out.kind === 'image/webp') {
        end = Math.min(u.length, 8 + le32(u, 4) + (le32(u, 4) & 1));
        for (let p = 12, k = 0; k < 2000 && p + 8 <= end; k++) { const cc = u8s(u, p, p + 4), n = le32(u, p + 4), d = u.subarray(p + 8, Math.min(end, p + 8 + n)); if (cc === 'EXIF') tiff(u8s(d, 0, 6) === 'Exif\0\0' ? d.subarray(6) : d); else if (cc === 'XMP ') xmp(d); p += 8 + n + (n & 1); }
      } else if (out.kind === 'image/gif') {
        let p = 13 + (u[10] & 0x80 ? 3 * (1 << ((u[10] & 7) + 1)) : 0);
        const subs = grab => { let t = ''; for (let g = 0; g < 100000 && p < u.length; g++) { const n = u[p++]; if (!n) break; if (grab && t.length < 20000) t += u8s(u, p, p + n); p += n; } return t; };
        for (let k = 0; k < 100000 && p < u.length; k++) {
          const b = u[p++];
          if (b === 0x3b) { end = p; break; }
          if (b === 0x21) { const label = u[p++]; const t = subs(label === 0xfe); if (label === 0xfe) keep(t); }
          else if (b === 0x2c) { const f = u[p + 8]; p += 9; if (f & 0x80) p += 3 * (1 << ((f & 7) + 1)); p++; subs(false); }
          else break;
        }
      }
    } catch (e) {}
    const label = (list, where) => { for (const f of list) { delete f.file; delete f.line; f.what += ' (' + where + ')'; out.finds.push(f); } };
    const w = words.filter(Boolean).join('\n').slice(0, 200000);
    if (w.trim()) label(read('text/plain', w, 'picture', {side: true}), 'written in the picture\'s hidden notes');
    if (out.gps) out.finds.push({kind: 'personal', what: 'a photo that carries the place it was taken (a GPS position in its notes)'});
    if (end > 0 && end < u.length) { out.after = u.length - end; const tail = u.subarray(end, Math.min(u.length, end + 2e6)); if (out.after >= 16 && wordy(tail)) label(read('text/plain', decode(tail).text, 'picture'), 'written after the end of the picture, where nobody sees it'); }
    return out;
  }

  /* ---------- an inscription's metadata: the words in it ----------
     cborWords(bytes): every piece of text in a CBOR value (the format of an inscription's metadata and properties), one a
     line. ordinals.com shows metadata on the inscription's page, so people and AI agents both read it. Never run. */
  function cborWords(bytes) {
    const u = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes), words = []; let p = 0, items = 0;
    const len = ai => { if (ai < 24) return ai; if (ai === 24) return u[p++]; if (ai === 25) { p += 2; return u[p - 2] << 8 | u[p - 1]; } if (ai === 26) { p += 4; return be32(u, p - 4); } if (ai === 27) { p += 8; return be32(u, p - 8) * 4294967296 + be32(u, p - 4); } return -1; };
    const item = d => {
      if (p >= u.length || d > 40 || ++items > 20000) throw new Error('stop');
      const b = u[p++], mt = b >> 5, ai = b & 31;
      if (mt === 7) { if (ai === 31) return 'break'; p += ai === 24 ? 1 : ai === 25 ? 2 : ai === 26 ? 4 : ai === 27 ? 8 : 0; return; }
      const n = len(ai);
      if (mt === 0 || mt === 1) return;
      if (mt === 2 || mt === 3) { if (ai === 31) { while (item(d + 1) !== 'break'); return; } if (n < 0 || p + n > u.length) throw new Error('stop'); if (mt === 3 && words.length < 4000) words.push(utf8(u.subarray(p, p + Math.min(n, 100000)))); p += n; return; }
      if (mt === 4) { if (ai === 31) { while (item(d + 1) !== 'break'); } else for (let i = 0; i < n; i++) item(d + 1); return; }
      if (mt === 5) { if (ai === 31) { while (item(d + 1) !== 'break') item(d + 1); } else for (let i = 0; i < n; i++) { item(d + 1); item(d + 1); } return; }
      if (mt === 6) item(d + 1);
    };
    try { while (p < u.length) item(0); }
    catch (e) { for (const m of u8s(u, 0, Math.min(u.length, 400000)).matchAll(/[\x20-\x7e]{12,}/g)) { if (words.length > 4000) break; if (!words.includes(m[0])) words.push(m[0]); } }   // (not well-formed: the plain words in its bytes are still read)
    return words.join('\n').slice(0, 400000);
  }

  /* ---------- (2.1.0) the plain words inside any file ----------
     stringsIn(bytes): every run of 16 or more readable letters in a file's bytes (plain ASCII, or UTF-16), one a line. For files
     it has no reader for (a font, a program, a packed archive it can't open): words tucked into them are still read. */
  function stringsIn(bytes) {
    const u = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes), n = Math.min(u.length, 8e6), out = []; let room = 400000;
    const ok = c => c >= 0x20 && c < 0x7f || c === 9;
    for (let i = 0; i < n && room > 0 && out.length < 4000;) {
      if (!ok(u[i])) { i++; continue; }
      let j = i; while (j < n && ok(u[j])) j++;
      if (j - i >= 16) { const t = u8s(u, i, Math.min(j, i + 20000)); out.push(t); room -= t.length; i = j; continue; }
      if (j - i === 1 && u[i + 1] === 0) {   // (UTF-16: a letter, a zero, a letter, a zero...)
        let k = i, t = ''; while (k + 1 < n && ok(u[k]) && u[k + 1] === 0 && t.length < 20000) { t += String.fromCharCode(u[k]); k += 2; }
        if (t.length >= 16) { out.push(t); room -= t.length; i = k; continue; }
      }
      i = j;
    }
    return out.join('\n');
  }
  return {VERSION, KINDS, KIND, read, tally, isText, visible, flashes, scanWallet, isAddr, readModel, readSound, isModel: t => /^model\//i.test(String(t || '').trim()),
    decode, inside, readPicture, cborWords, wordy, picKind, joinCode, strip, looksLikeCode, stringsIn};
});
