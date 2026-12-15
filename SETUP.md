# MilkBook – setup guide

MilkBook is a free Android app for a milk delivery business. It handles:

- customers
- delivery boys
- daily milk delivery (morning and evening rounds)
- milk distribution
- payments
- monthly invoices
- WhatsApp and SMS bills
- reminders
- Excel export
- Google Sheets sync

It is an installable web app (PWA). Once installed it opens from its own icon, runs full screen and works offline. Your data is saved on your phone.

## 1. Put the app online (free, about 5 minutes, one time)

Pick one of these options.

**Option A – GitHub Pages**
1. Sign in at github.com and create a new **public** repository, e.g. `milkbook`.
2. Choose **Add file → Upload files** and upload every file in this folder: `index.html`, `manifest.json`, `sw.js`, `xlsx.full.min.js`, `icon-192.png` and `icon-512.png`. Commit.
3. Go to **Settings → Pages**. Under Source, choose **Deploy from a branch**, then pick `main` and `/ (root)`. Save.
4. After about a minute your link is `https://<your-username>.github.io/milkbook/`.

**Option B – Netlify**
Sign in at app.netlify.com. Drag this folder onto **Add new site → Deploy manually**. Netlify gives you a link.

The app holds no data online, so the link only serves the app itself. Your business data stays on your phone and in your own Google Sheet.

## 2. Install it on your Android phone

1. Open the link in **Chrome** on your phone.
2. Tap the **⋮** menu, then **Add to Home screen** (or **Install app**), then **Install**.
3. Open **MilkBook** from its icon. After the first open it works offline.

**Optional – a real APK file:** go to pwabuilder.com, enter your link and choose **Package for stores → Android**. This is free. It builds an APK that you can install directly on the phone.

## 3. Daily use

| When | What to do |
|---|---|
| First day | Go to **More → Delivery boys** and add your boys. Then open **Customers** and add each customer with their rate, morning litres, evening litres and delivery boy. |
| Every round | Open **Delivery** and tap **Load round** to fill in every customer's usual litres. Change a quantity if needed. Tap ✓ (delivered) or ✕ (skipped), or **Mark all delivered**. |
| After the round | Tap **Save to distribution** to record the milk each boy took. Then open **More → Milk distribution** and add returns and cash. **Send route list** sends each boy his stops on WhatsApp. |
| Payment received | Tap **+ Payment** on Home, or open the customer → **+ Payment**. |
| Month end | Open **Bills** and choose the month. Tap **Save invoices for all**, then **Send bills on WhatsApp**. Tap a customer to see their invoice, print it or save it as a PDF, or send it by SMS. |

## 4. Excel and Google Drive

In the app, go to **More → Excel & Google Drive**.

- **Download Excel** saves one `.xlsx` file. It has these sheets: Customers, Milk Distribution, Milk Delivery, Delivery Boys, Payments, Invoices and Monthly Summary.
- **Share to Drive / WhatsApp** opens Android's share menu. Pick **Drive** to save the file into Google Drive.
- **Google Sheets sync** keeps a live Google Sheet in your Drive with the same tabs. It updates automatically after changes, and **Restore from Sheets** moves everything to a new phone. To set it up:
  1. Create a new Google Sheet at drive.google.com.
  2. Open **Extensions → Apps Script** and paste in `google-apps-script.gs`. Change `CHANGE-THIS-SECRET` to a secret word of your own and save.
  3. Choose **Deploy → New deployment → Web app**. Set **Execute as: Me** and **Who has access: Anyone**. Deploy and allow access.
  4. Paste the Web app link (it ends in `/exec`) and your secret word into the app, then tap **Save & sync now**.
- **Save backup** creates one file that holds everything. You can restore from it later.

## 5. Good to know

- **Messages:** WhatsApp and SMS open with the message already written. You tap Send. The app can't send messages by itself, which keeps it free.
- **Reminders:** turn them on in **Settings**. You get a notification at your chosen time if today's round isn't recorded, and on the 1st of the month for bills. Android only shows these if the app was opened recently.
- **Data:** your data stays on your phone and in your own Google account. Turn on Google Sheets sync or save backups regularly. Uninstalling Chrome or clearing its data would delete the copy on the phone.
- **Settings:** set your currency symbol, WhatsApp country code (91 for India, 44 for the UK), UPI ID and default rate there.
