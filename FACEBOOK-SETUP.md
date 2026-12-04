# Showing Facebook posts on the home page

The home page has a "Latest from Facebook" section with the three newest
posts from https://www.facebook.com/thesteampros. The site reads them when
it builds, and a daily rebuild picks up new ones. Until the steps below are
done, the section stays hidden and the site works as usual.

Katrina needs to do step 1, because Facebook only gives the key to an admin
of the page. Steps 2 and 3 can be done by whoever manages the website.

## 1. Get a Page access token (Katrina, about 15 minutes)

1. Go to https://developers.facebook.com, log in with the Facebook account
   that runs The Steam Pros page, and click **Get Started** if asked.
2. Click **My Apps**, then **Create App**. Name it something like
   "Steam Pros website". Pick the option for managing everything on your
   Page. The app can stay in development mode. It never needs review,
   because only you use it.
3. Open the **Graph API Explorer** (Tools menu). Choose your new app at the
   top right. Under **User or Page**, choose **Get Page Access Token**.
4. Add the permissions `pages_show_list` and `pages_read_engagement`,
   click **Generate Access Token**, and approve it for The Steam Pros page.
5. Make the token last: open the **Access Token Debugger** (Tools menu),
   paste the token, and click **Extend Access Token**. Copy the long-lived
   token it shows.
6. Back in the Graph API Explorer, paste that long-lived token into the
   token box and run the query `me/accounts`. Find The Steam Pros in the
   result and copy its `access_token`. That is the Page token. A Page token
   made this way does not expire on a timer. It stops working if the
   password changes or the app loses access, and then you repeat these
   steps.

Keep the token private. Don't put it in the code, an email or a chat.

## 2. Give the token to Cloudflare

1. In the Cloudflare dashboard, open **Workers & Pages**, then the
   `the-steam-pros` Worker.
2. Go to **Settings**, then **Build**, then **Variables and secrets**.
3. Add a **secret** named `FB_PAGE_TOKEN` and paste the Page token.
4. On the same Build settings, under **Deploy Hooks**, create a hook named
   "Daily rebuild" for the `main` branch. Copy the URL it gives you. Treat
   it like a password: anyone with it can start a build.
5. Start a new build (or push any change). The Facebook section appears
   once the build finishes.

## 3. Turn on the daily rebuild in GitHub

1. In the GitHub repository, go to **Settings**, then **Secrets and
   variables**, then **Actions**.
2. Add a repository secret named `CF_DEPLOY_HOOK_URL` and paste the deploy
   hook URL.
3. To test it, open the **Actions** tab, choose **Daily rebuild**, and click
   **Run workflow**. A new build should start in Cloudflare.

The rebuild runs every morning at about 6 or 7 a.m. Eastern. GitHub turns
off scheduled jobs in a public repository after 60 days without any commits.
If posts stop updating, open the Actions tab and switch the workflow back on.

## If posts don't show up

The Cloudflare build log has a line starting with `[facebook]` that says
what went wrong, such as a missing or expired token. A problem with
Facebook never stops the site from building. The section just stays
hidden until the next build that works.
