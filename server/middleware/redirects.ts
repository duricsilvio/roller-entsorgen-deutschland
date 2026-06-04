export default defineEventHandler((event) => {
  const redirects: Record<string, string> = {
    '/roller-entsorgen-koeln/': '/roller-entsorgen-koeln',
    '/roller-verschrotten-kosten/': '/roller-verschrotten-kosten',
    '/roller-verschrotten/': '/roller-verschrotten-kosten',
    '/roller-verschrotten': '/roller-verschrotten-kosten',
    '/datenschutzerklarung/': '/datenschutz',
    '/datenschutzerklarung': '/datenschutz',
  }

  const path = event.path
  const target = redirects[path]

  if (target) {
    return sendRedirect(event, target, 301)
  }
})
