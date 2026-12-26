// Shared static Shop page embed. Return a fragment to the normal iframe
// integration; the Region & Language feature is implemented in the component,
// not by changing pages. Keeps response/cached host scripts isolated.
(() => {
  window.CoralFooterRegion = { mode: 'component' }
})()
