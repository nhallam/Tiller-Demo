#!/usr/bin/env python3
"""Decode base64 from stdin (or a file) and write it to a target path.

Usage:
    python3 b64write.py <target-path> <b64-file>
    cat b64.txt | python3 b64write.py <target-path>

Creates parent directories as needed. Used when mirroring Drive files locally.
"""
import base64
import os
import sys

target = sys.argv[1]
src = sys.argv[2] if len(sys.argv) > 2 else None

data = open(src).read() if src else sys.stdin.read()
data = "".join(data.split())

os.makedirs(os.path.dirname(os.path.abspath(target)), exist_ok=True)
with open(target, "wb") as fh:
    fh.write(base64.b64decode(data))

print(f"{target}: {os.path.getsize(target)} bytes")
