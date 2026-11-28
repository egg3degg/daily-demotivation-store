"""Builds /roast/ and /roast/thanks/. Usage: python3 build_roast.py [pdt_PRODUCT_ID]
Without an id the page is a preview: checkout button disabled, banner shown, noindex. Pass the Dodo product id to go live."""
import sys
from partials import *
PRODUCT_ID = sys.argv[1] if len(sys.argv) > 1 else "PRODUCT_ID_PENDING"   # <-- PLACEHOLDER until the Dodo product exists
PENDING = PRODUCT_ID == "PRODUCT_ID_PENDING"
CHECKOUT = f"https://checkout.dodopayments.com/buy/{PRODUCT_ID}"
RETURN = "https://demotivation.shaolinpanda.com/roast/thanks/"
LINK = '<link rel="stylesheet" href="../assets/roast.css">'
title, desc = "Personal Demotivation · Daily Dose of Demotivation", "A custom demotivational poster and a voiced reel, written about your situation or a friend's. Delivered within 48 hours."
def page(h, body): return h.replace("</head>", LINK + ('<meta name="robots" content="noindex">' if PENDING else "") + "</head>") + body + foot("../")
pend_banner = f'''<div class="pending"><b>Preview.</b> Checkout isn't open yet, so the order button is switched off. (Placeholder product id: <code>PRODUCT_ID_PENDING</code>.)</div>''' if PENDING else ""
body = f'''
<div class="wrap">
<div class="rhero">
 <div class="mono" style="color:var(--lime)">A custom order · made for one person</div>
 <h1>A PERSONAL <span>DEMOTIVATION</span></h1>
 <p class="sub">Tell us what you're about to do, or what a friend is about to do. We write one honest, deadpan line about the situation and turn it into a poster and a voiced reel. Yours, or a gift for someone who needs to hear it.</p>
 <div class="price"><span class="amt">$9</span><span class="note">or ₹349 in India · one-time · delivered by email within 48 hours</span></div>
 <p class="small" style="margin:0 0 14px">Plus local taxes where applicable, calculated at checkout.</p>
 <a class="btn" href="#order">Order yours</a>
 {pend_banner}
</div></div>

<section class="light"><div class="wrap">
 <h2>WHAT YOU GET</h2>
 <div class="gets">
  <div class="card"><h3>A poster</h3><p>1080 × 1350 JPG, made for sharing, with your line and your situation on it.</p></div>
  <div class="card"><h3>A printable A4 PDF</h3><p>The same poster, in colour and in an ink-saver edition, ready to stick on a fridge or a wall.</p></div>
  <div class="card"><h3>A voiced reel</h3><p>A 15 to 20 second vertical video: dry voiceover, music, your line landing on the last word.</p></div>
 </div>
 <h2 style="margin-top:46px">EXAMPLES</h2>
 <p>Made-up people, made-up situations. Yours will be about yours.</p>
 <div class="exs">
  <figure><img src="../assets/roast/ex-maya.jpg" alt="Poster: 'Love it, keep us posted' is investor for no. You will hear it thirty-nine times." width="720" height="900" loading="lazy"><figcaption>“Starting a startup” · savage-but-kind</figcaption></figure>
  <figure><img src="../assets/roast/ex-priya.jpg" alt="Poster: this degree costs a flat back home and qualifies you for jobs asking five years of experience." width="720" height="900" loading="lazy"><figcaption>“Moving abroad for a master's degree” · savage-but-kind · ordered as a gift</figcaption></figure>
  <figure><video controls preload="none" playsinline poster="../assets/roast/ex-reel.jpg" width="540" height="960"><source src="../assets/roast/ex-reel.mp4" type="video/mp4"></video><figcaption>“Learning guitar at 40” · gentle. The reel, with sound. Music: “Gymnopedie No 1” by Kevin MacLeod (incompetech.com), CC BY 4.0.</figcaption></figure>
 </div>
</div></section>

<section><div class="wrap">
 <h2>HOW IT WORKS</h2>
 <ol class="steps">
  <li><b>Tell us.</b> Fill in the form below: who it's for, the situation, the tone, your email.</li>
  <li><b>Pay.</b> Checkout is handled by Dodo Payments. Your answers travel with the order.</li>
  <li><b>Receive.</b> Within 48 hours we email the poster, the PDF and the reel to the address on your receipt.</li>
 </ol>
</div></section>

<section class="lime" id="order"><div class="wrap">
 <h2>ORDER A PERSONAL DEMOTIVATION</h2>
 <form class="order" action="{CHECKOUT}" method="get" autocomplete="on">
  <input type="hidden" name="redirect_url" value="{RETURN}">
  <input type="hidden" name="metadata_product" value="personal-demotivation">
  <label>Who is it for?</label>
  <div class="row"><label><input type="radio" name="metadata_for" value="self" checked> Me</label><label><input type="radio" name="metadata_for" value="gift"> A gift for someone</label></div>
  <label for="n">First name or nickname <span class="hint">Optional. One name, letters only. No surnames.</span></label>
  <input id="n" type="text" name="metadata_name" maxlength="24" pattern="[A-Za-z][A-Za-z'.\\-]{{0,23}}" autocomplete="off">
  <label for="s">The situation or goal <span class="hint">For example: “starting a startup”, “quitting my job”, “learning guitar at 40”. Up to 140 characters.</span></label>
  <textarea id="s" name="metadata_situation" required minlength="4" maxlength="140"></textarea>
  <label for="t">Tone</label>
  <select id="t" name="metadata_tone"><option value="gentle">Gentle: warm and deadpan</option><option value="savage">Savage-but-kind: sharper, still on your side</option></select>
  <label for="e">Email for delivery</label>
  <input id="e" type="email" name="email" required autocomplete="email">
  <label class="ok"><input type="checkbox" name="metadata_rules_ok" value="yes" required> <span>I've read the rules below. The details are about a situation, and nobody's private details are in them. If it's a gift, the person wouldn't mind.</span></label>
  <button class="btn" type="submit"{" disabled" if PENDING else ""}>{"Checkout opens soon" if PENDING else "Continue to checkout, $9"}</button>
  <p class="small">You'll pay on Dodo Payments' checkout. Your form answers are sent to it as order notes and to us so we can make your order. No trackers on this page.</p>
 </form>
</div></section>

<section class="light"><div class="wrap" style="max-width:900px">
 <h2>THE RULES</h2>
 <ul class="rules">
  <li><b>Situations, not insults.</b> The joke is about what you're doing, never about who you are.</li>
  <li><b>No surnames, photos or private details</b> of anyone who hasn't agreed to this. First names or nicknames only.</li>
  <li><b>Off limits:</b> appearance, health, religion, caste, race, gender and sexuality. Also politics, death, self-harm and anything about children.</li>
  <li><b>We can refuse.</b> If an order breaks the rules we'll say so by email and refund you in full.</li>
  <li><b>Gifts are for people who'd laugh.</b> If you wouldn't say it to their face, don't order it.</li>
  <li><b>It's comedy.</b> Not advice, not therapy, not a verdict on your plans. If you're having a hard time, please talk to someone you trust.</li>
 </ul>
</div></section>

<section class="light faq" style="padding-top:0"><div class="wrap" style="max-width:820px">
 <h2>FAQ</h2>
 <details><summary>How long does it take?</summary><p>Up to 48 hours after payment. Most orders arrive sooner. If we miss 48 hours, email us and we'll refund you.</p></details>
 <details><summary>Who writes it?</summary><p>The line is drafted with the help of AI, then screened by our brand-voice rules and checked so it doesn't copy known quotes. The voice in the reel is synthetic. Nobody is impersonated.</p></details>
 <details><summary>Can I get changes?</summary><p>If we got the situation wrong or you spot a typo, email us once and we'll fix it for free. We can't rewrite it to be about something else.</p></details>
 <details><summary>What happens to my answers?</summary><p>They're used to make your order and deleted within 30 days of delivery. See our <a href="../privacy/">privacy policy</a>. Dodo Payments, our merchant of record, handles payment, tax and your receipt.</p></details>
 <details><summary>Refunds?</summary><p>If we refuse your order, miss the 48 hours, or the files don't work, you get a full refund. Details in our <a href="../terms/">terms</a>. Questions: <a href="mailto:{EMAIL}">{EMAIL}</a>.</p></details>
 <details><summary>Can I share it?</summary><p>Yes. Post the poster and the reel wherever you like, and tag <a href="{IG}">@the.daily.demotivation</a> if you feel kind. Please keep the music credit with the reel.</p></details>
</div></section>
'''
import os
os.makedirs("roast/thanks", exist_ok=True)
open("roast/index.html", "w").write(page(head(title, desc, "../", "roast/"), body))
thanks = head("Order received · Daily Dose of Demotivation", "Your personal demotivation is on its way.", "../../", "roast/thanks/").replace("../../assets/site.css", "../../assets/site.css") + f'''
<div class="wrap legal" style="text-align:center;margin:0 auto;padding:40px 22px 80px">
 <img src="../../assets/logo_mark.png" alt="" style="width:120px">
 <h1>ORDER RECEIVED</h1>
 <p style="font-size:19px">Your personal demotivation is being written. We'll email the poster, the PDF and the reel to the address on your receipt within 48 hours.</p>
 <p>Nothing arrived after two days? Email <a href="mailto:{EMAIL}">{EMAIL}</a> with your order email.</p>
 <p style="margin-top:26px"><a class="btn" href="../../">Back to the store</a></p>
</div>''' + foot("../../")
thanks = thanks.replace("</head>", '<meta name="robots" content="noindex"></head>')
open("roast/thanks/index.html", "w").write(thanks)
print("built /roast/ with", PRODUCT_ID)
