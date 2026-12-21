// Update this object to swap the route without touching scene wiring.
export const ACTIVE_ROUTE = {
  name: "Hangzhou to Paris",
  start: {
    label: "杭州",
    latitude: 30.2741,
    longitude: 120.1551,
  },
  end: {
    label: "巴黎",
    latitude: 48.8566,
    longitude: 2.3522,
  },
  marker: {
    color: 0xffffff,
  },
  arc: {
    color: 0xffffff,
    style: "solid",
    tubeRadius: 0.009,
    endRadiusRatio: 0.28,
    taperPower: 0.78,
  },
  camera: {
    midpoint: {
      latitude: 55,
      longitude: 65,
    },
    transitionDurationMs: 2500,
    locationDistance: 1.656,
    zoomOutDistance: 0.82,
  },
};
