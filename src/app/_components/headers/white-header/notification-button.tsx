import React from "react";
import { useState } from "react";
import { useClickAway } from "react-use";

const NotificationButton = () => {
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
    const ref = React.useRef(null);
    useClickAway(ref, () => setIsNotificationOpen(false));

  return (
    <div className="notification-icon" ref={ref}>
      <img
        src="/img/icons/account/alert.svg"
        onClick={() => setIsNotificationOpen(!isNotificationOpen)}
      />
      <div className="number" onClick={() => setIsNotificationOpen(!isNotificationOpen)}>3</div>
      <div className={`notification-msgs ${isNotificationOpen ? "" : "none"}`}>
        <div className="notification-msg">
          <div className="icon">
            <img src="/img/icons/account/exclamation-mark.svg" />
          </div>
          <div className="msg">
            <div className="msg-content">
              Lorem ipsum <a href="#">dolor</a> sit amet. Lorem ipsum <a href="#">dolor</a> sit amet.
            </div>
            <div className="date-and-btn">
              <div className="date">15.01.2025</div>
              <div className="close">Прочитано</div>
            </div>
          </div>
        </div>
        <div className="notification-msg">
          <div className="icon">
            <img src="/img/icons/account/exclamation-mark.svg" />
          </div>
          <div className="msg">
            <div className="msg-content">
              Lorem ipsum <a href="#">dolor</a> sit amet.
            </div>
            <div className="date-and-btn">
              <div className="date">15.01.2025</div>
              <div className="close">Прочитано</div>
            </div>
          </div>
        </div>
        <div className="notification-msg">
          <div className="icon">
            <img src="/img/icons/account/exclamation-mark.svg" />
          </div>
          <div className="msg">
            <div className="msg-content">
              Lorem ipsum <a href="#">dolor</a> sit amet.
            </div>
            <div className="date-and-btn">
              <div className="date">15.01.2025</div>
              <div className="close">Прочитано</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotificationButton;
