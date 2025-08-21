// // mapboxgl.accessToken = mapToken;

// // if (listing.geometry && Array.isArray(listing.geometry.coordinates) && listing.geometry.coordinates.length === 2) {
// //     const map = new mapboxgl.Map({
// //         container: 'map', // container ID
// //         style: "mapbox://styles/mapbox/streets-v12", // style URL
// //         center: listing.geometry.coordinates, // [lng, lat]
// //         zoom: 9
// //     });

// //     new mapboxgl.Marker({ color: "red" })
// //         .setLngLat(listing.geometry.coordinates)
// //         .setPopup(
// //             new mapboxgl.Popup({ offset: 25 }).setHTML(
// //                 `<h4>${listing.title}</h4><p>Exact location will be provided after booking</p>`
// //             )
// //         )
// //         .addTo(map);
// // } else {
// //     console.warn("No valid coordinates found for this listing.");
// //     document.getElementById("map").innerHTML = "<p style='color:red;'>Map location not available for this listing.</p>";
// // }

// const coords = listing.geometry.coordinates; 
// if (coords && coords.length === 2) {
//     const map = new mapboxgl.Map({
//         container: 'map',
//         style: "mapbox://styles/mapbox/streets-v12",
//         center: [coords[0], coords[1]], // make sure this is [lng, lat]
//         zoom: 9
//     });

//     new mapboxgl.Marker({ color: "red" })
//         .setLngLat([coords[0], coords[1]])
//         .setPopup(
//             new mapboxgl.Popup({ offset: 25 })
//             .setHTML(`<h4>${listing.title}</h4><p>Exact location will be provided after booking</p>`)
//         )
//         .addTo(map);
// } else {
//     console.warn("No valid coordinates found for this listing.");
//     document.getElementById("map").innerHTML =
//         "<p style='color:red;'>Map location not available for this listing.</p>";
// }

<% if (listing.geometry && Array.isArray(listing.geometry.coordinates) && listing.geometry.coordinates.length === 2) { %>
  const coordinates = <%- JSON.stringify(listing.geometry.coordinates) %>;

  const map = new mapboxgl.Map({
    container: "map",
    style: "mapbox://styles/mapbox/streets-v11",
    center: coordinates,
    zoom: 12,
  });

  new mapboxgl.Marker({ color: "red" })
    .setLngLat(coordinates)
    .setPopup(
      new mapboxgl.Popup({ offset: 25 })
        .setHTML(`
          <div class="popup">
            <h6><%= listing.title %></h6>
            <p>Exact location will be shared after booking</p>
          </div>
        `)
    )
    .addTo(map);
<% } else { %>
  console.warn("No geometry found for this listing");
<% } %>