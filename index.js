
/*
    Basic Javascript Interface to lookup by Email or Domain
*/
const assert = require('assert');
const json = require('./json/data.json')

function hostnameFromEmailAddress(email) {
    if (email && typeof email==='string' && email.search(/@/)>0)
        return email.split(/@/)[1]
    return null
}

function isFakeDomain(domain) {
    for(let dom of Object.keys(json.domains)) {
        // exact match
        if (dom===domain.toLowerCase().trim()) return true
        // subdomain match
        if (domain.search(new RegExp(`.+\\.${dom}`))===0) return true
    }
    return false
}

function isFakeEmail(email) {
    return isFakeDomain(hostnameFromEmailAddress(email))
}

// basic tests
if (require.main==module) {
    console.log(`Running tests`)
    let all_domains = Object.keys(json.domains)
    // all domains we know must be detected as FakeDomain
    for(let domain of all_domains)
    {
        // exact match
        assert.equal(isFakeDomain(domain),true)
        // subdomain match for example any@sub.test.com should match if test.com is part of the filter
        assert.equal(isFakeDomain(`sub.${domain}`),true)
        assert.equal(isFakeDomain(`sub.sub.${domain}`),true)
        assert.equal(isFakeDomain(`another.sub.sub.${domain}`),true)
        // sub$hostname should not be detected as fakedomain - if we have test.com in the filter, subtest.com should not be detected as fake
        if (domain.search(/^[^.]+\.[^.]+$/)==0) 
            {
                assert.equal(isFakeEmail(`any@sub${domain}`),false)
                assert.equal(isFakeDomain(`sub${domain}`),false)
            }
        assert.equal(isFakeEmail(`any@${domain}`),true)
        assert.equal(isFakeEmail(`any@sub.${domain}`),true)
    }
    console.log(`OK`)
}


module.exports = {
    isFakeDomain,
    isFakeEmail
}