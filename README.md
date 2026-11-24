# THE PLAN (spend-stop.com)

Users go on website, input what they wanna buy (title description amount currency link reminderTime etc), enter their email and get reminded in x days.
They get some number of days recommended based on the price.

Accounts are email-based, no password, they immediately have an account created by doing this once.

When they get their email, they click the link to review the spending, go on our website (signed in via magic link), from where they can click the link to the product they wanna buy.

## therefore we need

web

- [ ] public landing page (pretty) where you can type in your initial purchase plan, login button
- [ ] a logged-in dashboard, with subpages for details of each product your planning to buy, needs to be possible to link to a detail page of a specific product via query parameter. overview of all planned purchases, big + button
- [ ] login page
- [ ] magic link verify page, with redirects & appropriate messages if it worked / didnt work

api

- [x] signup endpoint
- [ ] login endpoint: sends email with magic link & verify magic link endpoint
- [ ] sign out & sign out everywhere endpoints
- [ ] create new spending endpoint, also user acc based
- [ ] magic link setup, one per user at a time, invalidated even if the user is already signed in and the magic link did nothing
- [ ] send out automated purchase reminder emails, with an up-to-date magic link & product id
- [ ] get certain spending details endpoint, authenticated with user account
- [ ] get all spendings of a certain user

# API DOCS

## General Stuff

### GET /

Returns: `{ message: "Hello World" }`

### GET /joke

Returns: `{ joke: "x" }`, where x is a random joke.

## User Auth

### POST /users/sign-up

Expects: `{ email: "x", name: "y" }`, where the name is optional.

Returns:

- 200: `{ status: "success" }`, and sends an email with a magic link to the user
- errors

### POST /users/sign-in

Expects: `{ email: "x" }`

Returns:

- 200: `{ status: "success" }`, and sends an email with a magic link to the user
- errors

### POST /users/verify-magic-link

Expects: `{ token: "x" }`, where x is the magic link token.

Returns:

- 200: `{ status: "success" }`, and sets an account cookie
- errors

### POST /users/sign-out

Returns:

- 200: `{ status: "success" }`, and removes the account cookie
- errors

### POST /users/sign-out-everywhere

Returns:

- 200: `{ status: "success" }`, and stops all account sessions
- errors
