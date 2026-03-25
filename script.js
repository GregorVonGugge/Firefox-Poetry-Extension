var poem = 0;
var urls;

function make_urls_object(links) {
    urls = links;
}
function summon_poem(command) {
    if (!command === "summon-poem") {
        return;
    }
    poem = Math.floor(Math.random() * (27390 + 1));
    browser.tabs.create({
        active: true,
        url: "https://www.poetryfoundation.org/poetrymagazine/poems/" + urls[poem.toString()]
    });
}

var response = fetch("./urls.json");
urls = response.then(data => data.json());
urls.then(object => make_urls_object(object));
browser.commands.onCommand.addListener(summon_poem);