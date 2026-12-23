# TEMPORARY: scores the same pictures with three other free picture checkers (all Apache-2.0); prints as it goes
import sys, json, os, time, torch, timm
from PIL import Image
from transformers import AutoModelForImageClassification, AutoImageProcessor
D = sys.argv[1]; rows = json.load(open(os.path.join(D, 'rows.json'))); torch.set_num_threads(os.cpu_count()); rows.sort(key=lambda r: -r['now'])
mq = timm.create_model('hf_hub:Marqo/nsfw-image-detection-384', pretrained=True).eval(); cfg = timm.data.resolve_model_data_config(mq); tr = timm.data.create_transform(**cfg, is_training=False); print('marqo', mq.pretrained_cfg.get('label_names'), cfg, flush=True)
def vit(n):
    m = AutoModelForImageClassification.from_pretrained(n).eval(); p = AutoImageProcessor.from_pretrained(n); print(n, m.config.id2label, flush=True); return m, p, [i for i, l in m.config.id2label.items() if 'nsfw' in l.lower()][0]
V = {'fal': vit('Falconsai/nsfw_image_detection'), 'adam': vit('AdamCodd/vit-base-nsfw-detector')}
mi = [i for i, l in enumerate(mq.pretrained_cfg['label_names']) if l.upper().startswith('N')][0]; T = {k: 0 for k in ('mq', 'fal', 'adam')}; C = {k: [0] * 10 for k in T}; n = 0
def run(k, ims):
    m, p, j = V[k]; t = time.time(); s = m(**p(images=ims, return_tensors='pt')).logits.softmax(-1)[:, j].tolist(); T[k] += time.time() - t; return s
with torch.no_grad():
    for i in range(0, len(rows), 16):
        B = rows[i:i + 16]; ims = [Image.open(os.path.join(D, r['id'] + '.png')).convert('RGB') for r in B]
        t = time.time(); s = mq(torch.stack([tr(x) for x in ims])).softmax(-1)[:, mi].tolist(); T['mq'] += time.time() - t; f = run('fal', ims)
        for r, a, b in zip(B, s, f): r['mq'] = round(a, 3); r['fal'] = round(b, 3)
        W = [(r, x) for r, x in zip(B, ims) if r['now'] or r['mq'] >= .2 or r['fal'] >= .2]
        if W:
            for (r, x), a in zip(W, run('adam', [x for _, x in W])): r['adam'] = round(a, 3); print('ROW ' + json.dumps(r, separators=(',', ':')), flush=True)
        for r in B:
            n += 1
            for k in C:
                if k in r: C[k][min(9, int(r[k] * 10))] += 1
print('DONE', n, 'seconds', {k: round(v) for k, v in T.items()}, 'spread', json.dumps(C), flush=True)
