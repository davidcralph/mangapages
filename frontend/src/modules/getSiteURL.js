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
      default:
        break;
    }
}