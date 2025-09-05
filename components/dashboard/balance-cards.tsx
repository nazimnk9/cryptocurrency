import Image from "next/image"
import Link from "next/link"
import type { ECMBalance } from "@/types/dashboard"

interface BalanceCardsProps {
  balance: ECMBalance
}

export default function BalanceCards({ balance }: BalanceCardsProps) {
  return (
    <>
      {/* ECM Coin Overview */}
      <div className="card-1-sm card-1 mt30">
        <div className="row gy-3">
          <div className="col-xxl-4 col-lg-6">
            <div className="card-1-sm card-1 d-flex align-items-center justify-content-between flex-wrap">
              <div className="user-balance-card d-flex align-items-center">
                <div className="coin-balance-logo text-center p-0">
                  <Image src="/ecm-coin.jpg" alt="ECM Coin" width={56} height={56} />
                </div>
                <div className="balance-info">
                  <p>ECM Coin</p>
                  <div className="d-flex g-10">
                    <span>{balance.current.toLocaleString()}</span>
                  </div>
                </div>
              </div>
              <Link href="/token-details" className="gradient-btn-small">
                See Details
              </Link>
            </div>
          </div>

          {/* Placeholder cards */}
          <div className="col-xxl-4 col-lg-6">
            <div className="card-1-sm card-1 d-flex align-items-center justify-content-between">
              <div className="user-balance-card d-flex align-items-center">
                <div className="coin-balance-logo text-center p-0 placeholder-glow">
                  <span className="placeholder"></span>
                </div>
                <div className="balance-info">
                  <p className="placeholder-glow">
                    <span className="placeholder placeholder-width-100"></span>
                  </p>
                  <p className="placeholder-glow">
                    <span className="placeholder placeholder-width-120 mt-1"></span>
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="col-xxl-4 col-lg-6">
            <div className="card-1-sm card-1 d-flex align-items-center justify-content-between">
              <div className="user-balance-card d-flex align-items-center">
                <div className="coin-balance-logo text-center p-0 placeholder-glow">
                  <span className="placeholder"></span>
                </div>
                <div className="balance-info">
                  <p className="placeholder-glow">
                    <span className="placeholder placeholder-width-100"></span>
                  </p>
                  <p className="placeholder-glow">
                    <span className="placeholder placeholder-width-120 mt-1"></span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Detailed Balance Information */}
      <div className="d-flex flex-column g-20">
        <div className="row gy-4 mt-1">
          <div className="col-xl-3">
            <div className="dashboard-box h-100">
              <div className="coin-list-header d-flex align-items-center g-10">
                <Image src="/ecm-logo.jpg" alt="ECM" width={50} height={50} />
                <span>ECM Coins</span>
              </div>
              <div className="card-1-sm card-1 mt-2 h-auto">
                <div className="section-heading">
                  <span className="p-sm">Current ECM Balance</span>
                  <h4 className="mt-2">{balance.current.toLocaleString()}</h4>
                  <div className="day-user-count d-flex align-items-center day-user-count-up green g-5 mt-1">
                    <i className="fa-solid fa-caret-up"></i> +500
                    <span className="text-white p-xm">Added today!</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="col-xl-9">
            <div className="dashboard-box">
              <div className="row gy-2 gx-3">
                {/* Staking Section */}
                <div className="col-md-6">
                  <p className="text-center mb-3 p-2 bg-2682">Stacking</p>
                  <div className="row gy-2 gx-3">
                    <div className="col-lg-6">
                      <div className="card-1-sm card-1">
                        <div className="user-balance-card d-flex align-items-center">
                          <div className="balance-logo">
                            <Image src="/staked-icon.jpg" alt="Staked" width={40} height={40} />
                          </div>
                          <div className="balance-info ps-2 ms-2">
                            <p>ECM Staked</p>
                            <span>{balance.staked.toLocaleString()}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-lg-6">
                      <div className="card-1-sm card-1">
                        <div className="user-balance-card d-flex align-items-center">
                          <div className="balance-logo">
                            <Image src="/profit-icon.jpg" alt="Profit" width={40} height={40} />
                          </div>
                          <div className="balance-info ps-2 ms-2">
                            <p>Estimated Profit</p>
                            <span>{balance.estimatedProfit.toLocaleString()}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Purchase & Bonus Section */}
                <div className="col-md-6">
                  <p className="text-center mb-3 p-2 bg-2682">Purchase & Bonus</p>
                  <div className="row gy-2 gx-3">
                    <div className="col-lg-6">
                      <div className="card-1-sm card-1">
                        <div className="user-balance-card d-flex align-items-center">
                          <div className="balance-logo">
                            <Image src="/purchase-icon.png" alt="Purchase" width={40} height={40} />
                          </div>
                          <div className="balance-info ps-2 ms-2">
                            <p>Your Purchase</p>
                            <span>{balance.purchased.toLocaleString()}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="col-lg-6">
                      <div className="card-1-sm card-1">
                        <div className="user-balance-card d-flex align-items-center">
                          <div className="balance-logo">
                            <Image src="/bonus-icon.jpg" alt="Bonus" width={40} height={40} />
                          </div>
                          <div className="balance-info ps-2 ms-2">
                            <p>Referral Bonus</p>
                            <span>{balance.referralBonus.toLocaleString()}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
