"""Check the released package without modifying the source tree."""
from pathlib import Path
import hashlib
import json
import zipfile

root = Path(__file__).resolve().parents[1]
src = root / "extension"
manifest = json.loads((src / "manifest.json").read_text(encoding="utf-8"))
version = manifest["version"]
rel = f"dist/ScholarLens-{version}.zip"
path = root / rel
checksum = hashlib.sha256(path.read_bytes()).hexdigest()
if (root / "SHA256SUMS").read_text().strip() != f"{checksum}  {rel}":
    raise SystemExit("Package checksum mismatch")
files = {f.relative_to(src).as_posix(): f for f in src.rglob("*") if f.is_file()}
with zipfile.ZipFile(path) as archive:
    if sorted(archive.namelist()) != sorted(files):
        raise SystemExit("Archive file list differs from extension/")
    for name, source in files.items():
        if archive.read(name) != source.read_bytes():
            raise SystemExit(f"Source mismatch in {name}")
required = set(manifest["icons"].values())
for script in manifest["content_scripts"]:
    required.update(script.get("js", []))
    required.update(script.get("css", []))
if required - files.keys():
    raise SystemExit(f"Missing resources {required - files.keys()}")
print(f"Verified ScholarLens {version} · {len(files)} files · {checksum}")
