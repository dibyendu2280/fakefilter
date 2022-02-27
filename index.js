/*
    Basic Javascript Interface to lookup by Email or Domain
*/

const json = require('./json/data.json')

function getDomain(email) {
    if (email && typeof email==='string' && email.search(/@/)>0)
        return email.split(/@/)[1]
    return null
}

function isFakeDomain(domain) {
    return json.domains.hasOwnProperty(domain.toLowerCase())
}

function isFakeEmail(email) {
    let domain = getDomain(email)
    if (domain) return isFakeDomain(domain)
    return false
}

// console.log(isFakeDomain('armyspy.com'))
// console.log(isFakeEmail('2@armyspy.com'))

module.exports = {
    isFakeDomain,
    isFakeEmail
}