const sites = [
  // Andhra Pradesh
  { name: "Mallikarjun", 
    nickname: "Srisailam Jyotirlinga", 
    local: "మల్లికార్జున జ్యోతిర్లింగం", 
    latitude: 16.0741, longitude: 78.8673, 
    type: ["Jyotirlingas"], 
    description: "Represents the loving parents (Shiva and Parvati) blessing devotees with family harmony and devotion", 
    image: "Mallikarjuna.png" },

  // Gujarat
  { name: "Somnath", 
    nickname: "Deo Patan", 
    local: "સોમનાથ જ્યોતિર્લિંગ", 
    latitude: 20.8880, longitude: 70.4012, 
    type: ["Jyotirlingas"], 
    description: "The first Jyotirlinga, symbolizing Lord Shiva as the eternal protector who restores faith after destruction", 
    image: "Somnath.png" },

  { name: "Nageshwar", 
    nickname: "Aundha Nagnath", 
    local: "નાગેશ્વર જ્યોતિર્લિંગ", 
    latitude: 22.3361, longitude: 69.0870, 
    type: ["Jyotirlingas"], 
    description: "Associated with protection from poison and serpents, symbolizing Shiva as Lord of Nagas", 
    image: "Nageshwar.png" },
  
  // Jharkhand
  { name: "Baidyanath", 
    nickname: "Baba Dham", 
    local: "बैद्यनाथ ज्योतिर्लिंग", 
    latitude: 24.4925, longitude: 86.7000, 
    type: ["Jyotirlingas"], 
    description: "Shows Shiva as the divine healer who removes suffering and diseases", 
    image: "Baidyanath.png" },

  // Madhya Pradesh
  { name: "Mahakaleshwar", 
    nickname: "Mahakal", 
    local: "महाकालेश्वर ज्योतिर्लिंग", 
    latitude: 23.1829, longitude: 75.7682, 
    type: ["Jyotirlingas"], 
    description: "Shows Shiva as the powerful lord of time and death who protects his devotees from fear", 
    image: "Mahakaleshwar.png" },

  { name: "Omkareshwar", 
    nickname: "Mamaleshwar", 
    local: "ओंकारेश्वर ज्योतिर्लिंग", 
    latitude: 22.2454, longitude: 76.1511, 
    type: ["Jyotirlingas"], 
    description: "Symbolizes the sacred sound “Om” and the unity of all creation", 
    image: "Omkareshwar.png" },

  // Maharashtra
  { name: "Bhimashankar", 
    nickname: "Moteshwar Mahadev", 
    local: "भीमाशंकर ज्योतिर्लिंग", 
    latitude: 19.0719, longitude: 73.5356, 
    type: ["Jyotirlingas"], 
    description: "Signifies Shiva’s victory over evil and protection of righteousness", 
    image: "Bhimashankar.png" },

  { name: "Trimbakeshwar", 
    nickname: "Trambakeshwar", 
    local: "त्र्यंबकेश्वर ज्योतिर्लिंग", 
    latitude: 19.9322, longitude: 73.5308, 
    type: ["Jyotirlingas"], 
    description: "Represents purification and the origin of the sacred Godavari River", 
    image: "Trimbakeshwar.png" },

  { name: "Grishneshwar", 
    nickname: "Ghushmeshwar", 
    local: "घृष्णेश्वर ज्योतिर्लिंग", 
    latitude: 20.0249, longitude: 75.1699, 
    type: ["Jyotirlingas"], 
    description: "Signifies faith, compassion, and the fulfillment of sincere prayers", 
    image: "Grishneshwar.png" },

  // Tamil Nadu
  { name: "Rameshwar", 
    nickname: "Ramanathaswamy", 
    local: "இராமேஸ்வரம் ஜோதிர்லிங்கம்", 
    latitude: 9.2881, longitude: 79.3174, 
    type: ["Jyotirlingas"], 
    description: "Represents devotion, forgiveness, and the connection between Lord Rama and Shiva", 
    image: "Rameshwar.png" },

  // Uttarakhand 
  { name: "Kedarnath", 
    nickname: "Kedar", 
    local: "केदारनाथ ज्योतिर्लिंग", 
    latitude: 30.7346, longitude: 79.0669, 
    type: ["Jyotirlingas"], 
    description: "Represents forgiveness and liberation from past sins", 
    image: "Kedarnath.png" },

  // Uttar Pradesh
  { name: "Kashi Vishwanath", 
    nickname: "Vishweshwar", 
    local: "काशी विश्वनाथ ज्योतिर्लिंग", 
    latitude: 25.3109, longitude: 83.0107, 
    type: ["Jyotirlingas"], 
    description: "Grants spiritual wisdom and liberation (moksha) to devotees", 
    image: "Vishwanath.png" },
];

  
  function initMap() {                                                // Declares a function named initMap. Google Maps calls this function to initialize (load) the map
    const India = { lat: 20.5937, lng: 78.9629 };  
    const isMobile = window.innerWidth < 900;                         // The current width of the browser screen (viewport) in pixels             
    const map = new google.maps.Map(document.getElementById("map"), { // Creates a constant object, google.maps.Map() → Google Maps constructor, document.getElementById("map") → Finds the HTML element with id "map" where the map will appear 
      zoom: isMobile ? 5 : 4.8,                                                      // Lower number = more zoomed out, Higher number = more zoomed in
      center: India,                                                  // Sets the center position of the map using the India coordinates
    });

    const infoWindow = new google.maps.InfoWindow({
      disableAutoPan: true
    });

      let activeMarker = null;

      sites.forEach(site => {

        const details = new google.maps.Marker({
          position: { lat: site.latitude, lng: site.longitude },
          map: map,
          title: site.name,
          icon: site.done
            ? {
                url: "https://cdn-icons-png.flaticon.com/128/1949/1949165.png",
                scaledSize: new google.maps.Size(40, 40),
              }
            : {
                url: "https://cdn-icons-png.flaticon.com/128/15870/15870220.png",
                scaledSize: new google.maps.Size(40, 40),            // width, height respectively
              }
        });

        details.addListener("mouseover", () => {
          if (activeMarker) return;
        
          infoWindow.setContent(`
            <div style="color:black; text-align:center;">

              <div style="font-weight:bold; font-size:20px; margin-bottom:10px;">
                ${site.name} 
              </div>

            </div>
          `);                                                       // infoWindow.setContent for name

          infoWindow.open(map, details);
        });                                                         // details.addListener("mouseover", ()
      
        details.addListener("mouseout", () => {
          if (!activeMarker) {
          infoWindow.close();
          }
        });                                                         // details.addListener("mouseout", ()
      
        details.addListener("click", () => {
          activeMarker = details;
          map.setCenter(details.getPosition());
          map.setZoom(isMobile ? 8 : 10);
        
          infoWindow.setContent(`
            <div style="color:black; text-align:center;">

              <div style="font-weight:bold; font-size:20px; margin-bottom:10px;">
                ${site.local} (${site.nickname}) 
              </div>

              <img src="${site.image}" 
                alt="${site.local}"
                style="width:100%; max-width:220px; height:auto; object-fit:contain; border-radius:8px; margin-bottom:10px;" />

              <div style="font-weight:bold; font-style:italic; font-size:13px; color:#0096c7; margin-bottom:10px;">
                ${site.description || "No details available"}
              </div>

            </div>
          `);                                                       //  infoWindow.setContent for local, nickname and image

          infoWindow.open(map, details);

        });                                                         // details.addListener("click", ()
      })                                                            // sites.forEach(site
      
      map.addListener("click", () => {
        activeMarker = null;
        infoWindow.close();
      });

  };                                                                //function initMap()


