const FeedbackButton = () => {
  return (
    <div className="feedback-icon">
      <img src="/img/icons/account/msg-empty-black.svg" />
      <div className="number">3</div>
      <div className="notification-msgs none">
        <div className="notification-msg">
          <div className="icon">
            <img src="/img/icons/account/exclamation-mark.svg" />
          </div>
          <div className="msg">
            <div className="msg-content">
              Lorem ipsum <a href="#">dolor</a> sit amet. Lorem ipsum{" "}
              <a href="#">dolor</a> sit amet.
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
export default FeedbackButton;
