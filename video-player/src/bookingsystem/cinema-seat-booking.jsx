import React, { useMemo, useState } from 'react'

function CinemaSeatBooking({ layout, seatTypes, bookSeats, currency, onBookingComplete, title, subTitle }) {

    let colors = [
        "blue", "purple", "yellow", "green", "red", "indigo", "pink", "gray"
    ]

    const getSeatType = (row) => {
        // console.log(row);
        const seatTypeEntries = Object.entries(seatTypes)

        for (let index = 0; index < seatTypeEntries.length; index++) {
            const [type, config] = seatTypeEntries[index];
            // console.log(config);


            if (config.rows.includes(row)) {
                let colour = colors[index % colors.length]
                return {
                    type, colour,
                    ...config
                }
            }
        }

        const [firsttype, config] = seatTypeEntries[0];
        return {
            type: firsttype, colour: colors[0],
            ...config
        }

    }

    const initializeSeats = useMemo(() => {
        const seats = [];

        for (let row = 0; row < layout.rows; row++) {
            const seatRow = []
            const seatTypeInfo = getSeatType(row)

            for (let seat = 0; seat < layout.seatPerRow; seat++) {
                const seatId = `${String.fromCharCode(65 + row)}${seat + 1}`;
                seatRow.push({
                    id: seatId,
                    row,
                    seat,
                    type: seatTypeInfo?.type || "regular",
                    price: seatTypeInfo?.price || 150,
                    colour: seatTypeInfo?.colour || "blue",
                    status: bookSeats.includes(seatId) ? "booked" : "available",
                    selected: false
                })
            }

            seats.push(seatRow)
        }

        console.log(seats);

        return seats
        // eslint-ignore
    }, [layout, seatTypes, bookSeats])

    const [seats, setSeats] = useState(initializeSeats);
    const [selectSeat, setselectSeat] = useState([]);

    const getColourClass = (colorName) => {

        let classCol = `bg-${colorName}-100 border-${colorName}-300 text-${colorName}-800 hover:bg-${colorName}-200`;
        // console.log(classCol);

        return classCol
    }

    const getSeatClassName = (seat) => {
        // console.log(seat);

        const baseClass = `w-8 sm:w-10 sm:h-10 lg:h-12 m-1 rounded-t-lg border-2 cursor-pointer transition-all duration-200 flex items-center justify-center text-xs 
        sm:text-sm font-bold backgrount-blue-200 border-blue-200 text-blue-200`

        if (seat.status === "booked") {
            console.log('knkmm');

            return `${baseClass} bg-gray-400 border-gray-500 text-gray-600 cursor-not-allowed`
        }

        if (seat.selected) {
            return `${baseClass} bg-green-500 border-green-600 text-white transform scale-110`
        }

        return `${baseClass} ${getColourClass(seat.colour)}`;

        // return baseClass;
    }


    const handelSeatClick = (rowIndex, seatIndex) => { }

    const renderSeatSection = (seatRow, startIndex, endIndex) => {
        // console.log(seatRow, startIndex, endIndex);

        return (
            <div className='flex'>
                {seatRow.slice(startIndex, endIndex).map((seat, index) => {
                    return (
                        <div className={getSeatClassName(seat)} key={seat.id}
                            title={`${seat.id} - ${getSeatType(seat.row)?.name || "Regular"} - ${currency}${seat.price}`}

                            onClick={() => handelSeatClick(seat.row, startIndex + index)}
                        >
                            {" "}
                            {startIndex + index + 1}
                        </div>
                    )
                })}
            </div>
        )
    }

    return (
        <div className='w-full min-h-screen bg-gray-50 p-4'>
            {/* title */}
            <div className='max-w-6xl mx-auto bg-white rounded-lg shadow-lg p-6'>
                <h1 className='text-2xl lg:text-3xl font-bold text-center mb-2 text-gray-800'>{title}</h1>
                <p className='text-2xl lg:text-3xl font-bold text-center mb-2'>{subTitle}</p>

                {/* scream */}

                <div>
                    <div className='w-full h-4 bg-gradient-to-r from-gray-300 via-gray-400 to-gray-300 rounded mb-2 shadow-inn' />
                    <p className='text-center text-sm text-gray-500 font-medium'>SCREEN</p>
                </div>

                {/* Seat map */}

                <div className="mb-6 overflow-x-auto">
                    <div className='flex flex-col items-center min-w-max'>
                        {
                            seats.map((row, index) => {
                                return (
                                    <div key={index} className='flex item-center mb-2'>
                                        <span className='flex  justify-center items-center mr-3'>{String.fromCharCode(65 + index)}</span>
                                        {/* to be continede */}

                                        {renderSeatSection(row, 0, layout.aislePosition)}
                                        {/* aisle */}
                                        <div className="w-8"></div>
                                        {renderSeatSection(row, layout.aislePosition, layout.seatPerRow)}

                                    </div>
                                );
                            })
                        }
                    </div>
                </div>
            </div>
            {/* legend */}
            {/* summery */}
            {/* book button */}
        </div>
    )
}

export default CinemaSeatBooking;