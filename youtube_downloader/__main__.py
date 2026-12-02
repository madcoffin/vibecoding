"""`python3 youtube_downloader` 처럼 폴더째 실행할 때의 진입점."""
import os
import runpy

runpy.run_path(
    os.path.join(os.path.dirname(os.path.abspath(__file__)), "youtube_downloader.py"),
    run_name="__main__",
)
