# STELYX — minimal starter

A minimal Next.js App Router + TypeScript starter for the STELYX scrapbook-style website.

## Requirements

- Node.js 20.9 or newer
- npm
- VS Code (recommended)

## Run locally

1. Extract the ZIP.
2. Open the extracted `STELYX` folder in VS Code.
3. Open **Terminal → New Terminal**.
4. Run:

   ```bash
   npm install
   npm run dev
   ```

5. Open http://localhost:3000 in your browser.

Stop the development server with `Ctrl + C`.

## Useful commands

- `npm run dev` — start the local development server
- `npm run build` — create a production build
- `npm run start` — run the production build
- `npm run lint` — run ESLint

## Where to edit

- `src/app/page.tsx` — homepage sections and content
- `src/app/globals.css` — visual styling and responsive rules
- `src/app/layout.tsx` — site metadata and root layout
- `src/lib/chatbot/knowledge.ts` — information the AI assistant can use
- `public/` — place generated images and textures here

## AI chatbot API key

The chatbot uses Groq. Copy `.env.example` to `.env.local` in the project root and replace `your_groq_api_key_here` with your Groq API key. Keep `.env.local` private and never commit it. The key is used only by the server API route.

## Website and chatbot enquiry emails

The website enquiry form and chatbot send notifications through Web3Forms to the inbox configured for your Web3Forms access key. The chatbot sends only after the visitor reviews and confirms the enquiry. Set the same Web3Forms access key in `.env.local`:

```text
NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY=your_web3forms_access_key
```

The Web3Forms access key is used by browser submissions and will be included in the client bundle. Add the variable to Vercel as well as `.env.local`, then redeploy.

## Free Gmail enquiry acknowledgements

`google-apps-script.gs` contains a separate Google Apps Script automation. It checks the Gmail inbox for recent Web3Forms notifications with the subject `STELLYX | New Client Enquiry`, then sends the acknowledgement to the client email in the notification. It records processed message IDs to avoid sending the same acknowledgement again, skips invalid addresses and the STELLYX inbox, and continues if one notification fails. It runs every five minutes and uses Google's available Apps Script/Gmail quotas.

Set it up once:

1. Sign in to [script.google.com](https://script.google.com) as `stellyxtechnologies@gmail.com` and choose **New project**.
2. In the editor, open `Code.gs`, remove its sample code, and paste all the contents of this repository's `google-apps-script.gs` file.
3. Save the project. In the function dropdown, select `createStellyxAcknowledgementTrigger` and click **Run**.
4. When Google asks for access, choose the same Gmail account, review the requested Gmail and trigger permissions, and click **Allow**. Google may show an **Advanced** option for this personal script; only continue if you are comfortable authorizing the code you pasted.
5. In Web3Forms, make sure your access key delivers website and chatbot notifications to `stellyxtechnologies@gmail.com`. Submit a test enquiry using an email address you can check. The notification should arrive at STELLYX, and the acknowledgement should arrive at the test address within about five minutes. Check spam folders too.
6. To troubleshoot, open the Apps Script project's **Executions** page. Confirm the trigger is listed under **Triggers**, and confirm the Web3Forms notification is in the inbox with the exact subject above and includes `Name` and `Email` fields. The script only searches inbox notifications from the last 30 days.

The Apps Script runs under your Gmail account; it is not an endpoint on the website. Do not paste Gmail passwords or authorization tokens into the website or Vercel.

## Asset folders

Create these folders as you generate assets:

```text
public/
  textures/
    paper/
    folds/
    grain/
  collage/
    hero/
    journey/
    services/
    stats/
    footer/
  illustrations/
  fonts/
```

The current homepage uses CSS placeholders so it runs before your generated images are ready. We will replace these placeholders with your real collage assets as we build each section.

## Notes

- The visual styling is a starting scaffold, not a finished recreation of the reference.
- Google Fonts are currently imported in CSS for convenience. We can move them to `next/font` during the performance pass.
- Contact links currently use `mailto:hello@stelyx.com` as a placeholder. Replace this with your actual contact address later.