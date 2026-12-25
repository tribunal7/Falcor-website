import {products} from './data'
export const rooms = [
 [
  "ravello",
  "Palm Beach",
  "Waterfront living room",
  "palm-beach-living-room",
  "Window light and walnut",
  "The dark bookcase and arched windows give this room two strong lines. A soft ivory floor leaves the view through the arches as the brightest part of the room. White mineral flecks echo the pale upholstery without repeating its woven texture.",
  "Start with the center window and carry a joint line toward the sofa. Compare that layout with a full tile centered on the opening. Check both ends of the bookcase for narrow cuts before choosing.",
  "Lay a sample flat by the window. Check how it looks against the upholstery at noon and again when the table lamps are on."
 ],
 [
  "ravello",
  "Boca Raton",
  "Boutique hotel reception",
  "boca-raton-reception",
  "A curved desk against a straight grid",
  "The brass trim at the desk picks up the warmer side of the ivory. The long arches repeat down the corridor, so the floor stays simple. A pale grout keeps the eye on the curved walnut face of the counter.",
  "Run the long edges toward the corridor. Draw the desk footprint on the setting plan to see where the arc meets each joint. Ask the millworker and tile installer to agree on the base detail before cutting.",
  "Request the wear and wet slip reports for the entry zone. Plan space for walk-off mats where guests bring in rain."
 ],
 [
  "ravello",
  "Delray Beach",
  "Spa waiting room",
  "delray-spa-reception",
  "Sage walls and a pale stone palette",
  "Cream linen and sage plaster can make a bright white floor feel stark. The soft ivory field bridges those colors. A low stone table brings a bolder pattern into the room without competing with the fine markings underfoot.",
  "Align the grid with the opening to the treatment rooms. Keep the same direction through the seating area and test a light sand grout near the green wall, where reflected color will be strongest.",
  "This example covers the dry waiting room. Review separate requirements for showers, drains and any floor guests cross with wet feet."
 ],
 [
  "ravello",
  "Naples",
  "Mediterranean kitchen",
  "naples-kitchen",
  "A light floor under olive cabinetry",
  "The terracotta arch gives this kitchen a warm focal point. Against it, the ivory base reads almost neutral. Fine variations in the tile complement the woven stools, while the matte surface keeps the brass pendants in focus.",
  "Use the island face as a reference. Compare a centered joint with a centered tile, checking cuts at the pantry and beneath the toe kicks. Plan the transition to the next room before ordering.",
  "Take the cabinet door, countertop sample and two cured grout samples into the kitchen. Check the combination in morning light and beneath the pendants."
 ],
 [
  "ravello",
  "Miami Beach",
  "Oceanfront dining room",
  "miami-beach-dining",
  "An open view beyond the table",
  "A round walnut table and dark bronze pendant anchor the dining area. The pale floor continues toward the glass, leaving the blue water and skyline uninterrupted by a contrasting border.",
  "Lay out the full living and dining area together. Follow the longest glazing line and check the joint positions at the sliding door track. Let the table float over that grid so the layout still works if the furniture moves.",
  "Check the building’s acoustic requirements and approved floor assembly. Confirm service elevator dimensions and delivery hours with the property manager."
 ],
 [
  "modena",
  "Fort Lauderdale",
  "Automotive showroom",
  "fort-lauderdale-showroom",
  "A quiet backdrop for silver paint",
  "The dark display wall makes the car silhouette easy to read. Fine sand tones separate the silver bodywork from the floor, and the glass facade brings natural light across the display bay.",
  "Sketch the primary view from the entrance and place the car on the grid. Compare joint spacing against the wheel positions. Coordinate display anchors and floor outlets with the installation plan.",
  "The image illustrates color only. Obtain written confirmation of wheel loads, turning loads, chemical exposure and the complete assembly before considering vehicle use."
 ],
 [
  "modena",
  "Miami",
  "Office reception",
  "miami-office",
  "Warm grey beside glass and oak",
  "Black mullions and glass partitions create a clear rhythm around the reception area. A sand-colored concrete look picks up the warmth of the desk and softens the shift from the waiting area to the workstations.",
  "Use the main corridor as the starting axis. Check joint intersections at office doors and at the leading edge of the reception desk. Draw the transition to carpet tile at the meeting rooms.",
  "Confirm finished heights on both sides of the transition. Reserve matching pieces for changes to floor outlets or future partition moves."
 ],
 [
  "modena",
  "Orlando",
  "Fashion boutique",
  "orlando-boutique",
  "A neutral floor for saturated color",
  "Burgundy fabric stands out against the sandy floor. Chrome fixtures reflect the surrounding colors, so the small grain helps keep the background consistent as the merchandise changes.",
  "Work outward from the center aisle and check the fit at both storefront returns. A straight grid gives the staff a reference for moving freestanding racks while keeping sightlines open.",
  "Review a sample under the actual display lights. Ask for the wear report and check maintenance requirements for frequently moved fixtures."
 ],
 [
  "modena",
  "Tampa",
  "Hotel lounge",
  "tampa-lounge",
  "Dark upholstery on a warm base",
  "Deep blue seating and walnut paneling give the lounge its strongest colors. Sand tones keep the open area between the lobby and the seating group visually connected to the wood.",
  "Carry the lobby grid past the rug and through the lounge. Check the distance between perimeter joints and the column bases. Avoid setting the entire plan around a rug that may later change.",
  "Ask the operator where luggage carts turn and where drinks are served. Review rolling loads, cleaning products and wet slip data for those areas."
 ],
 [
  "modena",
  "Miami",
  "Airport lounge",
  "miami-airport-lounge",
  "A long view toward the runway",
  "Daylight from the glazing changes quickly across this deep room. The fine grey and sand grain sits between the black leather seats and light metal tables, with a low-contrast grid along the circulation aisle.",
  "Map the route from the entry to the window seats. Use the long tile dimension along that route and coordinate outlet covers with seating groups. Review cuts at the glazing and access panels.",
  "Airport specifications require project-specific review. Confirm traffic ratings, rolling loads, accessible transitions, maintenance procedures and replacement stock with the facility team."
 ]
].map(([key,city,name,slug,title,idea,layout,review],i)=>({
 key,city,name,slug,title,idea,layout,review,image:'/products/'+key+'-'+(i%5)+'.webp',
 product:products.find(p=>p.slug.startsWith(key+'-') && p.slug.endsWith('-24x48'))!
}))
export const previewRobots=process.env.CONTEXT==='production'?{}:{robots:{index:false}}
