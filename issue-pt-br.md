# Draft issue for tensorpass/aiconnect — Portuguese (pt-BR) locale

**Title:** Add Portuguese (pt-BR) as a built-in locale

**Body:**

AI Connect ships five built-in locales today (`en, fr, he, ar, zh` in
`packages/react/src/pickerMessages.ts`). Portuguese is missing, which means a
Brazilian or Portuguese site shows its visitors an English connect window —
the exact moment where trust matters most.

I'm a native pt-BR speaker integrating AI Connect into a real Brazilian
retailer's site (a used bookstore; demo: <link>). My visitors read Portuguese;
the connect window and failure messages are the only English on the page.

I'd like to contribute the full pt-BR copy across `pickerMessages.ts`,
`moduleMessages.ts` and `failures/failureMessages.ts`, with the same tests the
other locales have. Happy to follow the direction rules — no new API, just the
sixth entry in `builtInMessages` and its siblings.

Is a new locale something the maintainers want, and is there a checklist beyond
the three message files (dictation language, docs, demo)?
