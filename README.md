# THE PLAN (spend-stop.com)

Users go on website, input what they wanna buy (title description amount link reminderTime etc), enter their email and get reminded in x days.
They get some number of days recommended based on the price.

Accounts are email-based, no password, they immediately have an account created by doing this once.

When they get their email, they click the link to review the spending, go on our website (signed in via magic link), from where they can click the link to the product they wanna buy.

## therefore we need

web

- [ ] public landing page (pretty) where you can type in your initial purchase plan, login button
- [ ] a logged-in dashboard, with subpages for details of each product your planning to buy, needs to be possible to link to a detail page of a specific product via query parameter. overview of all planned purchases, big + button
- [ ] magic link didnt work, please log in / just general login

api

- [ ] login endpoint: sends email with magic link
- [ ] create new spending endpoint, also user acc based
- [ ] magic link setup, one per user at a time, invalidated even if the user is already signed in and the magic link did nothing
- [ ] send out automated purchase reminder emails, with an up-to-date magic link & product id
- [ ] get certain spending details endpoint, authenticated with user account
- [ ] get all spendings of a certain user
