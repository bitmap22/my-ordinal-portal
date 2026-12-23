# TEMPORARY: scores the same pictures with three other free picture checkers (all Apache-2.0)
import sys, json, os, time, torch, timm
from PIL import Image
from transformers import AutoModelForImageClassification, AutoImageProcessor
D = sys.argv[1]; rows = json.load(open(os.path.join(D, 'rows.json'))); torch.set_num_threads(4)
mq = timm.create_model('hf_hub:Marqo/nsfw-image-detection-384', pretrained=True).eval(); cfg = timm.data.resolve_model_data_config(mq); tr = timm.data.create_transform(**cfg, is_training=False); print('marqo labels', mq.pretrained_cfg.get('label_names'), cfg.get('input_size'), cfg.get('crop_pct'))
def vit(n):
    m = AutoModelForImageClassification.from_pretrained(n).eval(); p = AutoImageProcessor.from_pretrained(n); print(n, m.config.id2label); return m, p, [i for i, l in m.config.id2label.items() if 'nsfw' in l.lower()][0]
V = {'fal': vit('Falconsai/nsfw_image_detection'), 'adam': vit('AdamCodd/vit-base-nsfw-detector')}
mi = [i for i, l in enumerate(mq.pretrained_cfg['label_names']) if l.upper().startswith('N')][0]; T = {k: 0 for k in ('mq', 'fal', 'adam')}
with torch.no_grad():
    for i in range(0, len(rows), 16):
        B = rows[i:i + 16]; ims = [Image.open(os.path.join(D, r['id'] + '.png')).convert('RGB') for r in B]
        t = time.time(); s = mq(torch.stack([tr(x) for x in ims])).softmax(-1)[:, mi].tolist(); T['mq'] += time.time() - t
        for r, x in zip(B, s): r['mq'] = round(x, 3)
        for k, (m, p, j) in V.items():
            t = time.time(); s = m(**p(images=ims, return_tensors='pt')).logits.softmax(-1)[:, j].tolist(); T[k] += time.time() - t
            for r, x in zip(B, s): r[k] = round(x, 3)
print('seconds', {k: round(v) for k, v in T.items()}, 'for', len(rows))
for r in rows:
    inc = r.get('inc') or {}; isum = inc.get('Po', 0) + inc.get('He', 0) + inc.get('Se', 0)
    if max(r['now'], r['mq'], r['fal'], r['adam'], isum) >= .3: print('ROW ' + json.dumps(r, separators=(',', ':')))
import collections
for k in ('mq','fal','adam'):
    c = collections.Counter(min(9, int(r[k] * 10)) for r in rows); print('SPREAD', k, [c[i] for i in range(10)])
print('ALL ' + json.dumps({'n': len(rows)}))
