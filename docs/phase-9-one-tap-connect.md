# One-tap "Connect" for Facebook and YouTube

After a ONE-TIME setup below, every brand is connected like this: More > Social accounts > **Connect Facebook**
(or **Connect YouTube**) > you sign in on Facebook's / Google's own page (their password, OTP or 2-step check)
> choose the Page or channel > done. No IDs, no tokens, no copying.

BrandPilot never sees your password. The platform gives BrandPilot a token that can only post (Facebook:
`pages_show_list`, `pages_manage_posts`, `pages_read_engagement`; YouTube: upload and read-only). The token is kept in
the backend and is never shown in the app.

The one-time setup cannot be skipped: Facebook and Google only allow a "Connect" button for an app that was
registered with them once. You do it once for ALL your brands. Screens change often; send a screenshot if one differs.

## One-time: update the backend

1. Copy the new `backend/Code.gs` into Apps Script (keep your `GOOGLE_CLIENT_ID` and `ALLOWED_EMAIL`).
2. Deploy > Manage deployments > pencil > Version: **New version** > Deploy.
3. Your **Web app URL** (ends with `/exec`) is the "return address" used below. Keep it handy.

## One-time: Facebook (covers every Facebook Page you own)

1. developers.facebook.com > My Apps > **Create App**. Choose the option for managing Pages / **Facebook Login**
   (Business or Other). Keep the app in **Development mode**: you can use it on your own Pages without Meta review.
2. Add the **Facebook Login** product (or use case). In its settings, put your Web app URL in
   **Valid OAuth Redirect URIs** and save.
3. App settings > **Basic**: copy the **App ID** and **App Secret**.
4. Apps Script > Project Settings > Script properties, add `META_APP_ID` and `META_APP_SECRET`.

## One-time: YouTube (covers every channel you own)

1. console.cloud.google.com, same project (Ads Engine). APIs and Services > Library > enable **YouTube Data API v3**.
2. Credentials / Clients > open your web client > **Authorized redirect URIs** > add your Web app URL. Save.
3. Google Auth Platform > Data access: add the scopes `youtube.upload` and `youtube.readonly` if it asks.
4. Script properties: `YT_CLIENT_ID` = that client's ID, `YT_CLIENT_SECRET` = its Client secret.
5. For long-lasting tokens set the app's publishing status to **In production** (Audience page). In "Testing",
   Google expires tokens after about 7 days. You will see an "unverified app" warning once: Advanced > continue.

## Every brand after that

More > Social accounts > pick the brand > **Connect Facebook** / **Connect YouTube**. Sign in. Choose the Page or
channel. If a connection ever expires the card shows **Reconnect**.

Each Page or channel can belong to only one brand, so one brand can never post through another brand's account.
The manual token method stays available under "Advanced" as a fallback.
