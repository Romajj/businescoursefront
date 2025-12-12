"use client";
import MenuAccount from "@/app/_components/headers/white-header/menu-account";

const AccountWrapper = (props: { children: React.ReactNode }) => {
  return (
    <main>
      <div className="account-container">
        <section>
          <div className="container">
            <div className="grid-account">
              <div>
                <MenuAccount className="account-nav" />
              </div>
              {props.children}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
};

export default AccountWrapper;
