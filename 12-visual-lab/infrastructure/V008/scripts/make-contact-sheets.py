"""Build contact sheets from rendered V008 MP4s with the already-required FFmpeg tile filter."""
from __future__ import annotations
import subprocess
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1];OUT=ROOT/'outputs'
BEATS=[0,89,90,179,180,239,240,329,330,419,420,479,480,539,540,599]
CAMERA=[15+30*i for i in range(20)]
CHOREO=[15+30*i for i in range(16)]
def make(video:str,frames:list[int],filename:str,cols:int,rows:int)->None:
 source=OUT/video;target=OUT/filename
 if source.is_symlink() or not source.is_file():raise FileNotFoundError(source)
 if len(frames)>cols*rows:raise ValueError('contact sheet grid is too small')
 select='+'.join(f'eq(n,{frame})' for frame in frames)
 filt=f"select='{select}',scale=320:180,tile={cols}x{rows}:nb_frames={len(frames)}:color=black"
 proc=subprocess.run(['ffmpeg','-hide_banner','-loglevel','error','-y','-i',str(source),'-vf',filt,'-frames:v','1','-q:v','2',str(target)],capture_output=True,text=True,timeout=240)
 if proc.returncode:raise RuntimeError(f'{filename}: {proc.stderr[-1200:]}')
 if not target.is_file() or target.stat().st_size<=0:raise RuntimeError(f'empty contact sheet {filename}')
 print(f'{filename}\t{target.stat().st_size}')
def main()->None:
 OUT.mkdir(parents=True,exist_ok=True)
 make('v008-v0-living-shot.mp4',BEATS,'v008-living-contact.jpg',4,4)
 make('v008-camera-gallery.mp4',CAMERA,'v008-lab002-contact.jpg',4,5)
 make('v008-choreo-gallery.mp4',CHOREO,'v008-lab006-contact.jpg',4,4)
if __name__=='__main__':main()
