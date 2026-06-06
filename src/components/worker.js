self.onmessage = function(e) {
    const bibtex = e.data;
    const references = bibtex.split('@').slice(1).map(entry => {
        const data = {};
        entry.split('\n').forEach(line => {
            const match = line.match(/^\s*([a-zA-Z]+)\s*=\s*["{](.*)["}],?/);
            if (match) data[match[1].toLowerCase()] = match[2];
        });
        return data;
    });

    self.postMessage(references);
};