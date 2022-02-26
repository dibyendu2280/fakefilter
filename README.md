# FakeFilter
The intention of this project is to sweep temporary and fake email addresses from registrations. We collect fake email providers and their domains and want to publish them here in different formats. We want that site owners use this repo as reliable source to find out all fake/temp provider registration attempts.

## Adding new Providers
Please help us to add new Providers to this list, simply create an issue with the title as providers main sitedomain, this way we can group them by domain. Your help is appreciated.


## Offline Formats
You may use one of these formats to have access to the information flow in your favorite programming language:

[Markdown](markdown/README.md)

[Json](json/data.json)

[Txt](txt/data.txt)

## Javascript
We have implemented npm/javascript interface for Javascript Developers

`npm i --save fakefilter`

Demo:
```
const { isFakeDomain, isFakeEmail } = require('fakefilter')

console.log(isFakeDomain('domain.com'))
console.log(isFakeEmail('user@domain.com'))
```