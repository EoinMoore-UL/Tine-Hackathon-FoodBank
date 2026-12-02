const js = (await Bun.file('./bundle.js').text()).replaceAll('</script', '<\\/script');
const css = await Bun.file('./output.css').text();
console.log(`<!DOCTYPE html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Ten Packs of Sugar — Community events</title><style>${css}</style></head><body><div id="root"></div><script type="module">${js}</script></body></html>`);
