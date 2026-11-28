EMAIL="nothing@shaolinpanda.com"
IG="https://www.instagram.com/the.daily.demotivation/"
YT="https://www.youtube.com/@thedailydemotivation"
FB="https://www.facebook.com/profile.php?id=61597256720639"
def head(title, desc, root, path=""):
    canon="https://demotivation.shaolinpanda.com/"+path
    return f'''<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{title}</title><meta name="description" content="{desc}">
<meta property="og:title" content="{title}"><meta property="og:description" content="{desc}"><meta property="og:image" content="https://demotivation.shaolinpanda.com/assets/og.jpg"><meta property="og:type" content="website"><meta name="twitter:card" content="summary_large_image">
<link rel="canonical" href="{canon}"><meta property="og:url" content="{canon}"><link rel="icon" href="{root}assets/favicon.png"><link rel="stylesheet" href="{root}assets/site.css"></head><body>
<div class="wrap"><nav><a class="brand" href="{root}"><img src="{root}assets/logo_mark.png" alt=""><span>DAILY DOSE OF <b>DE</b>MOTIVATION</span></a><a class="btn ghost" href="{root}#buy">Get the bundle</a></nav></div>'''
def foot(root):
    return f'''<footer><div class="wrap"><div class="row">
<div>© 2026 Daily Dose of Demotivation. Made with roughly 60% effort.</div>
<div><a href="{root}links/">Links</a> · <a href="{IG}">Instagram</a> · <a href="{YT}">YouTube</a> · <a href="{FB}">Facebook</a> · <a href="{root}privacy/">Privacy</a> · <a href="{root}terms/">Terms &amp; refunds</a> · <a href="mailto:{EMAIL}">Contact</a></div>
</div></div></footer></body></html>'''
