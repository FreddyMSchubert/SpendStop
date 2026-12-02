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
- [x] login endpoint: sends email with magic link & verify magic link endpoint
- [x] magic link setup, one per user at a time, invalidated even if the user is already signed in and the magic link did nothing
- [x] sign out & sign out everywhere endpoints
- [x] create new spending endpoint, also user acc based
- [x] send out automated purchase reminder emails, with an up-to-date magic link & product id
- [x] allow multiple active magic links per user, restricting to 1 breaks too much stuff
- [x] get certain spending details endpoint, authenticated with user account
- [x] get all spendings of a certain user
- [ ] UUIds as spending pkey to obscure how many spendings our service maintains

# API DOCS

## General Stuff

### GET /

Returns: `{ message: "Hello World" }`

### GET /joke

Returns: `{ joke: "x" }`, where x is a random joke.

## User Auth

### POST /users/sign-up

Expects: `{ email: "x", name: "y" }`, where the name is optional.

### POST /users/sign-in

Expects: `{ email: "x" }`

### POST /users/verify-magic-link

Expects: `{ token: "x" }`, where x is the magic link token.

### POST /users/sign-out

### POST /users/sign-out-everywhere

Expects session.

## Spendings

### POST /spendings

Expects session and `{ name: "", description: "", amount: 123, currency: "USD", url: "", reminderAt: x }`.

- description and url are optional
- name is between 1 and 64 characters long
- description is less than 256 long
- reminderAt is in ISO 8601 datetime format and must be in the future
- amount is represented as value * 10000, so e.g. 4,50£ = 45000

### GET /spendings

Expects: session. Optionally `{ id: x }`, where x is the spendings id to get only that spending.

Returns: The same json as POST /spendings takes as input. One large array of all spendings, or only a specific spnding if an id was specified.
