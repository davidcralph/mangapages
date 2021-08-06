export default function getSite(name) {
    switch (name) {
        case 'viz':
            return {
                url: 'https://www.viz.com/',
                urlpart2: ''
            }
        case 'inky':
            return {
                url: 'https://www.nintendo.com/games/detail/inkypen-switch/',
                urlpart2: ''
            }
        case 'netcomics':
            return {
                url: 'https://www.netcomics.com/us/comic/',
                urlpart2: ''
            }
        case 'azuki':
            return {
                url: 'https://www.azuki.co/series/',
                urlpart2: ''
            }
        case 'crunchyroll':
            return {
                url: 'https://www.crunchyroll.com/comics/manga/',
                urlpart2: '/volumes'
            }
        // todo: fix this because the URLs are different!
        case 'mangaplus':
            break;
        default:
            break;
    }
}