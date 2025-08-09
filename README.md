# Getting Started

To reproduce the issue:

```bash
npm install
npm run start

in the browser, open http://localhost:3637/app/dashboard

- click the 'Go to -Add Item-' Button, it goes to the list instead of add-new page.
- click the 'Go to -List-' Button, it goes to the list correctly.
```

From the [doc](https://tanstack.com/router/latest/docs/framework/react/routing/file-based-routing):

It should work:

```bash
📂 account
┄ ʦ route.tsx	    /account
┄ ʦ overview.tsx	/account/overview
```

What I am missing here?
