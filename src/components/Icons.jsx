import React from 'react';
  const S = ({ children, size = 20, sw = 2, fill = "none", ...rest }) =>
    React.createElement("svg", {
      width: size, height: size, viewBox: "0 0 24 24", fill,
      stroke: "currentColor", strokeWidth: sw, strokeLinecap: "round",
      strokeLinejoin: "round", "aria-hidden": true, ...rest,
    }, children);
  const P = (d) => React.createElement("path", { d, key: d });
  const raw = (...els) => els;

  const Icons = {
    grid: (p) => S({ ...p, children: raw(
      React.createElement("rect",{key:1,x:3,y:3,width:7,height:7,rx:1.5}),
      React.createElement("rect",{key:2,x:14,y:3,width:7,height:7,rx:1.5}),
      React.createElement("rect",{key:3,x:3,y:14,width:7,height:7,rx:1.5}),
      React.createElement("rect",{key:4,x:14,y:14,width:7,height:7,rx:1.5}) )}),
    building: (p) => S({ ...p, children: raw(
      P("M3 21h18"), P("M5 21V5a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1v16"),
      P("M15 21V9h3a1 1 0 0 1 1 1v11"),
      P("M8 7h2M8 11h2M8 15h2") )}),
    inbox: (p) => S({ ...p, children: raw(
      P("M22 12h-6l-2 3h-4l-2-3H2"),
      P("M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z") )}),
    users: (p) => S({ ...p, children: raw(
      P("M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"),
      React.createElement("circle",{key:1,cx:9,cy:7,r:4}),
      P("M22 21v-2a4 4 0 0 0-3-3.87"), P("M16 3.13a4 4 0 0 1 0 7.75") )}),
    search: (p) => S({ ...p, children: raw(
      React.createElement("circle",{key:1,cx:11,cy:11,r:8}), P("m21 21-4.3-4.3") )}),
    plus: (p) => S({ ...p, children: raw( P("M5 12h14"), P("M12 5v14") )}),
    eye: (p) => S({ ...p, children: raw(
      P("M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"),
      React.createElement("circle",{key:1,cx:12,cy:12,r:3}) )}),
    edit: (p) => S({ ...p, children: raw(
      P("M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"),
      P("M18.5 2.5a2.12 2.12 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z") )}),
    trash: (p) => S({ ...p, children: raw(
      P("M3 6h18"), P("M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"),
      P("M10 11v6"), P("M14 11v6") )}),
    check: (p) => S({ ...p, children: raw( P("M20 6 9 17l-5-5") )}),
    checkCircle: (p) => S({ ...p, children: raw(
      P("M22 11.08V12a10 10 0 1 1-5.93-9.14"), P("m9 11 3 3L22 4") )}),
    x: (p) => S({ ...p, children: raw( P("M18 6 6 18"), P("M6 6l12 12") )}),
    xCircle: (p) => S({ ...p, children: raw(
      React.createElement("circle",{key:1,cx:12,cy:12,r:10}), P("m15 9-6 6"), P("m9 9 6 6") )}),
    alert: (p) => S({ ...p, children: raw(
      P("M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"),
      P("M12 9v4"), P("M12 17h.01") )}),
    info: (p) => S({ ...p, children: raw(
      React.createElement("circle",{key:1,cx:12,cy:12,r:10}), P("M12 16v-4"), P("M12 8h.01") )}),
    logout: (p) => S({ ...p, children: raw(
      P("M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"), P("m16 17 5-5-5-5"), P("M21 12H9") )}),
    chevDown: (p) => S({ ...p, children: raw( P("m6 9 6 6 6-6") )}),
    chevRight: (p) => S({ ...p, children: raw( P("m9 18 6-6-6-6") )}),
    chevLeft: (p) => S({ ...p, children: raw( P("m15 18-6-6 6-6") )}),
    arrowLeft: (p) => S({ ...p, children: raw( P("m12 19-7-7 7-7"), P("M19 12H5") )}),
    phone: (p) => S({ ...p, children: raw(
      P("M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z") )}),
    mail: (p) => S({ ...p, children: raw(
      React.createElement("rect",{key:1,x:2,y:4,width:20,height:16,rx:2}), P("m22 7-10 6L2 7") )}),
    globe: (p) => S({ ...p, children: raw(
      React.createElement("circle",{key:1,cx:12,cy:12,r:10}), P("M2 12h20"),
      P("M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z") )}),
    pin: (p) => S({ ...p, children: raw(
      P("M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"),
      React.createElement("circle",{key:1,cx:12,cy:10,r:3}) )}),
    lock: (p) => S({ ...p, children: raw(
      React.createElement("rect",{key:1,x:3,y:11,width:18,height:11,rx:2}),
      P("M7 11V7a5 5 0 0 1 10 0v4") )}),
    clock: (p) => S({ ...p, children: raw(
      React.createElement("circle",{key:1,cx:12,cy:12,r:10}), P("M12 6v6l4 2") )}),
    filter: (p) => S({ ...p, children: raw( P("M22 3H2l8 9.46V19l4 2v-8.54L22 3z") )}),
    tag: (p) => S({ ...p, children: raw(
      P("M12.59 2.59A2 2 0 0 0 11.17 2H4a2 2 0 0 0-2 2v7.17a2 2 0 0 0 .59 1.42l8.84 8.84a2 2 0 0 0 2.82 0l7.17-7.17a2 2 0 0 0 0-2.82z"),
      P("M7 7h.01") )}),
    dot: (p) => S({ ...p, children: raw( React.createElement("circle",{key:1,cx:12,cy:12,r:9}) )}),
    eyeOff: (p) => S({ ...p, children: raw(
      P("M9.88 9.88a3 3 0 1 0 4.24 4.24"),
      P("M10.73 5.08A10.43 10.43 0 0 1 12 5c6.5 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"),
      P("M6.61 6.61A13.526 13.526 0 0 0 2 12s3.5 7 10 7a9.74 9.74 0 0 0 5.39-1.61"), P("m2 2 20 20") )}),
    door: (p) => S({ ...p, sw: 1.9, children: raw(
      P("M13 4h3a1 1 0 0 1 1 1v15"), P("M3 20h18"),
      P("M13 4 6 5.5A1 1 0 0 0 5 6.5V20h8z"), P("M10 12v.5") )}),
    calendar: (p) => S({ ...p, children: raw(
      React.createElement("rect",{key:1,x:3,y:4,width:18,height:18,rx:2}),
      P("M16 2v4"), P("M8 2v4"), P("M3 10h18") )}),
    shield: (p) => S({ ...p, children: raw(
      P("M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z") )}),
    trendUp: (p) => S({ ...p, sw: 2.2, children: raw( P("m3 17 6-6 4 4 8-8"), P("M21 7v6h-6") )}),
    list: (p) => S({ ...p, children: raw(
      P("M8 6h13"), P("M8 12h13"), P("M8 18h13"), P("M3 6h.01"), P("M3 12h.01"), P("M3 18h.01") )}),
    settings: (p) => S({ ...p, children: raw(
      React.createElement("circle",{key:1,cx:12,cy:12,r:3}),
      P("M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z") )}),
  };

export { Icons };
