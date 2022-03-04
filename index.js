
/*
    Basic Javascript Interface to lookup by Email or Domain
*/
const assert = require('assert');
const static_json = require('./json/data.json')

function hostnameFromEmailAddress(email) {
    if (email && typeof email==='string' && email.search(/@/)>0)
        return email.split(/@/)[1]
    return null
}

function isFakeDomain(domain,json=false) {
    if (!json) json=static_json
    for(let dom of Object.keys(json.domains)) {
        // exact match
        if (dom===domain.toLowerCase().trim()) return dom
        // subdomain match
        if (domain.search(new RegExp(`.+\\.${dom}`))===0) return dom
    }
    return false
}

function isFakeEmail(email,json=false) {
    return isFakeDomain(hostnameFromEmailAddress(email),json)
}

// basic tests
if (require.main==module) {
    let json = static_json
    console.log(`Running tests`)
    let all_domains = Object.keys(json.domains)
    // all domains we know must be detected as FakeDomain
    for(let domain of all_domains)
    {
        // console.log((domain),isFakeDomain(domain)===domain.toLowerCase())
        // exact match
        
        assert.notEqual(isFakeDomain(domain),false)
        // subdomain match for example any@sub.test.com should match if test.com is part of the filter
        assert.notEqual(isFakeDomain(`sub.${domain}`),false)

        assert.notEqual(isFakeDomain(`sub.sub.${domain}`),false)
        assert.notEqual(isFakeDomain(`another.sub.sub.${domain}`),false)
        // sub$hostname should not be detected as fakedomain - if we have test.com in the filter, subtest.com should not be detected as fake
        if (domain.search(/^[^.]+\.[^.]+$/)==0) 
            {
                assert.equal(isFakeEmail(`any@sub${domain}`),false)
                assert.equal(isFakeDomain(`sub${domain}`),false)
            }
        assert.notEqual(isFakeEmail(`any@${domain}`),false)
        assert.notEqual(isFakeEmail(`any@sub.${domain}`),false)
    }
    console.log(`OK`)
}


module.exports = {
    isFakeDomain,
    isFakeEmail
}
