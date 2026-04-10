import codecs
import os

files = ['e:/venture/app.js', 'e:/venture/styles.css', 'e:/venture/ff.html']
for f in files:
    try:
        with open(f, 'rb') as fp:
            data = fp.read()
        try:
            text = data.decode('utf-8')
        except UnicodeDecodeError:
            text = data.decode('utf-16le', errors='ignore')
        
        text = text.replace('\r', '')
        
        with open(f, 'wb') as fp:
            fp.write(text.encode('utf-8'))
        print(f"Fixed {f}")
    except Exception as e:
        print(f"Error on {f}: {e}")
