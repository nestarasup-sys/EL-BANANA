"""Diagnostic bootstrap: official release sizes verified via API, upstream digests absent.
Observe hashes, do not claim independent pre-pinning. No font bytes uploaded."""
import hashlib, json, zipfile
from pathlib import Path
root = Path(__file__).resolve().parents[1]
lock_path = root / "fonts.lock.json"
lock = json.loads(lock_path.read_text())
assets = {
    "inter-4.1-variable": ("Inter-4.1.zip", 33707794, "InterVariable.ttf", bytes.fromhex("00010000"), 206862670),
    "source-sans-3.052r-variable": ("WOFF2-source-sans-3.052R.zip", 3850565, "SourceSans3VF-Upright.ttf.woff2", b"wOF2", 102245034),
}
if len(lock["fonts"]) != 2 or {f["id"] for f in lock["fonts"]} != set(assets):
    raise ValueError("unexpected font IDs")
report = {"status":"observed_official_release_hashes","upstreamDigestAvailable":False,"fonts":[]}
for font in lock["fonts"]:
    name,size,member,magic,asset_id = assets[font["id"]]
    archive = root / "font-cache" / name
    if archive.is_symlink() or archive.stat().st_size != size:
        raise ValueError("archive size mismatch")
    a_hash = hashlib.sha256(archive.read_bytes()).hexdigest()
    with zipfile.ZipFile(archive) as z:
        matches = [i for i in z.infolist() if not i.is_dir() and Path(i.filename).name == member]
        if len(matches) != 1 or not 0 < matches[0].file_size <= 10_000_000:
            raise ValueError("ambiguous or oversized font member")
        data = z.read(matches[0])
        archive_member = matches[0].filename
    if not data.startswith(magic):
        raise ValueError("font signature mismatch")
    f_hash = hashlib.sha256(data).hexdigest()
    for key,value in (("archiveSha256",a_hash),("fontSha256",f_hash)):
        if font.get(key) is not None and font[key] != value:
            raise ValueError("pinned digest mismatch")
        font[key] = value
    out = root / "public/fonts" / member
    out.parent.mkdir(parents=True, exist_ok=True)
    if out.is_symlink():
        raise ValueError("symlink")
    out.write_bytes(data)
    report["fonts"].append({"id":font["id"],"version":font["version"],"source":font["source"],"assetId":asset_id,"archiveMember":archive_member,"archiveBytes":size,"fontBytes":len(data),"archiveSha256":a_hash,"fontSha256":f_hash})
# Ephemeral checkout only; never commit observed values automatically.
lock_path.write_text(json.dumps(lock,indent=2)+"\n")
(root/"outputs").mkdir(exist_ok=True)
(root/"outputs/font-provenance.json").write_text(json.dumps(report,indent=2)+"\n")
print(json.dumps(report,indent=2))
