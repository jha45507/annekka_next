'use client'
import React from 'react'
import { FcPrevious } from "react-icons/fc";
import { LuPrinterCheck } from "react-icons/lu";
import './spiritual-show-ticket.css'

export default  function Ticket(Props: Props) {

    const {movieNameEn, movieNameHi, durationEn, durationHi, seatNumber, showDate, showTime, ticketNo, noOfPersons, ticketPrice} = Props.params
    
    const back = () => { window.history.back() }
    
  return (
    <div style={{ marginTop: "1rem", color: "black" }}>

      <div className='no-print top-print-div'>
        {/* <button className='no-print' style={{ background: "blue" }} onClick={() => window.print()}>Print</button> */}
        <button className="no-print" onClick={() => {back()}}>
          <FcPrevious /> Back
        </button>
        <button className="no-print" onClick={() => {print()}} >
          <LuPrinterCheck/> Print Me
        </button>
      </div>

      <div className="ticket-container" id="booked-ticket">
        {/* Header Section */}
        <div className="ticket-logo-section">
          <div className="swastik">卐</div>
          <div className="brand-name-hi">चार धाम</div>
          <div className="brand-name-en">
            <span className="line"></span>
            CHAAR DHAM
            <span className="line"></span>
          </div>
        </div>

        <div className="address-section">
          <div>Chhatikara &ndash; Vrindavan Road, Distt. Mathura (U.P.).</div>
          <div>Email: info@chaardham.in | Website: www.chaardham.in</div>
        </div>

        <div className="cinema-name-section">
          <h1 className="cinema-name-en">Maa Shakti Cinema Hall</h1>
          <h2 className="cinema-name-hi">माँ शक्ति सिनेमा हॉल</h2>
        </div>

        <div className="badge-container">
          <div className="darshan-badge">
            <div>Divine Movie Darshan Ticket</div>
            <div>दिव्य मूवी दर्शन टिकट</div>
          </div>
        </div>

        {/* Movie Info Section */}
        <div className="movie-info-section">
          <div className="info-row">
            <strong>Movie/मूवी:</strong> {movieNameEn} / {movieNameHi}
          </div>
          <div className="info-row">
            <strong>Venue/स्थान:</strong> {"Maa Shakti Cinema Hall, Chaar Dham, Vrindavan"}/<br />{"माँ शक्ति सिनेमा हॉल, चार धाम-वृन्दावन"}
          </div>
          <div className="info-row">
            <strong>Duration/ अवधि:</strong> {durationEn}/{durationHi}
          </div>
        </div>

        <hr className="dashed-line" />

        {/* Ticket Details Section */}
        <div className="details-title">Ticket Details / टिकट विवरण</div>

        <div className="details-list">
          <div className="detail-item">
            <strong>Seat Number / सीट नंबर:</strong> <span>{seatNumber?.map((seat, index) => `${seat}${index < seatNumber.length - 1 ? ', ' : ''}`)}</span>
          </div>
          <div className="detail-item">
            <strong>Show Date / शो की तिथि:</strong> <span>{showDate}</span>
          </div>
          <div className="detail-item">
            <strong>Show Time / शो का समय:</strong> <span>{showTime}</span>
          </div>
          <div className="detail-item">
            <strong>Ticket No./ टिकट नंबर:</strong> <span>{ticketNo}</span>
          </div>
          <div className="detail-item">
            <strong>No of person(s) / व्यक्तियों की संख्या:</strong> <span>{noOfPersons}</span>
          </div>
          <div className="detail-item">
            <strong>Ticket Price/टिकट शुल्क:</strong> <span>{ticketPrice}</span>
          </div>
        </div>

        <hr className="dashed-line" />

        {/* Instructions Section */}
        <div className="instructions-section">
          <div className="instruction-group">
            <strong>Important Instructions:</strong>
            <ul>
              <li>Please arrive 15 minutes before show time</li>
              <li>Carry your ticket / Yatra Parchi with you</li>
              <li>Maintain silence and devotional decorum inside theatre</li>
              <li>Mobile phones on silent mode</li>
            </ul>
          </div>

          <div className="instruction-group">
            <strong>महत्वपूर्ण निर्देश:</strong>
            <ul>
              <li>कृपया शो के समय से 15 मिनट पहले पहुँचें।</li>
              <li>अपने साथ टिकट / यात्रा पर्ची अवश्य लाएँ।</li>
              <li>थिएटर के अंदर शांति एवं भक्ति पूर्ण वातावरण बनाए रखें।</li>
              <li>अपने मोबाइल फोन को साइलेंट मोड पर रखें।</li>
            </ul>
          </div>
        </div>

        <div className="auth-signatory">
          Authorized Signatory / प्राधिकृत हस्ताक्षरकर्ता
        </div>

        <hr className="dashed-line" />

        {/* Footer Section */}
        <div className="ticket-footer">
          <div>This is not just a movie, it is a Divine Darshan Experience</div>
          <div>यह केवल एक फिल्म नहीं, माता रानी का दिव्य दर्शन है</div>
        </div>
      </div>
     
    </div>


  );
}


interface Props {
  params: {
        movieNameEn: string,
        movieNameHi: string,
        durationEn: string;
        durationHi: string;
        seatNumber: string[];
        showDate: string;
        showTime: string;
        ticketNo: string;
        noOfPersons: string;
        ticketPrice: string;
  }
}