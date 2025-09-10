function groupAnagrammas(words) {
    const group = {};

    for (const word of words) {
        const key = [...word].sort().join(""); 
        if (!group[key]) group[key] = [];
        group[key].push(word);
    }

    return Object.values(group);
}

const words = ["bat", "tab", "tap", "pat", "cat"];
console.log(groupAnagrammas(words));
