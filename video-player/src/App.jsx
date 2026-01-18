// import BasicVideoPlayer from './components/basicvideoplayer'
// import Videojs from './components/videojs'
// import VideojsPlayer from './components/videojsPlayer'

import CinemaSeatBooking from './bookingsystem/cinema-seat-booking'

function App() {
  const layout = { rows: 8, seatPerRow: 12, aislePosition: 5 }
  const seatTYpe = {
    regular: { name: "Regular", price: 150, rows: [0, 1, 2] },
    premium: { name: "Premium", price: 300, rows: [3, 4, 5] },
    vip: { name: "Vip", price: 600, rows: [6, 7] },
  }

  return (
    <>
      {/* <VideojsPlayer /> */}
      <CinemaSeatBooking
        layout={layout}
        seatTypes={seatTYpe}
        currency="₹"
        onBookingComplete={() => { }}
        title="Cinema Hall Booking"
        subTitle="Select your Preferred seats"
        bookSeats={
          ["C2", "C4"]
        }
      />
    </>
  )
}


export default App
