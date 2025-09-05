import DashboardLayout from "@/components/dashboard/layout"
import TransactionTable from "@/components/dashboard/transaction-table"
import Image from "next/image"
import type { Transaction } from "@/types/dashboard"

// Mock transaction data
const mockTransactions: Transaction[] = [
  {
    id: "1",
    date: "12/10/2024",
    name: "Jane Cooper",
    email: "deanna.curtis@example.com",
    phone: "(704) 555-0127",
    uuId: "5320127",
    totalReferral: 300,
    status: "Active",
  },
  {
    id: "2",
    date: "12/10/2024",
    name: "Jane Cooper",
    email: "deanna.curtis@example.com",
    phone: "(704) 555-0127",
    uuId: "5320127",
    totalReferral: 300,
    status: "Deactive",
  },
  // Add more mock data as needed
]

export default function TransactionsPage() {
  return (
    <DashboardLayout title="Referral Manage.">
      {/* Search Section */}
      <div className="input bg-border-input">
        <div className="search-box-area p-4">
          <form>
            <div className="d-flex position-relative z-2 align-items-center">
              <div className="input bg-border-input position-relative w-100 p-1">
                <div className="search-icon">
                  <i className="search-icon fas fa-search"></i>
                </div>
                <input type="text" className="form-control" placeholder="Search here..." />
              </div>
              <div className="searching-btn">
                <button className="gradient-btn">Search Now</button>
              </div>
            </div>
          </form>
        </div>
      </div>

      {/* User Profile Section */}
      <div className="data-show-table-area dashboard-box mt30">
        <div className="row gy-4">
          <div className="col-xxl-7">
            <div className="profile-view-status d-flex align-items-center g20 flex-wrap">
              <div className="profile-lg-icon">
                <Image src="/user-profile-illustration.png" alt="user" width={80} height={80} />
              </div>
              <div className="verify-btn">
                <h6 className="small-title-text mb-2">Jane Cooper</h6>
                <div className="d-flex align-items-center g-10">
                  <div className="transparent-btn-sm border-gradient mt10">
                    <span className="gradient-color">
                      <i className="fa-solid fa-circle-check"></i> Verified LV.1
                    </span>
                  </div>
                  <div className="transparent-btn-sm border-gradient mt10">
                    <span>
                      <i className="fa-solid fa-circle-check skyblue"></i> UU ID: 45843909
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="col-xxl-5">
            <div className="milestone-offer-card h-100 d-flex flex-column g-10">
              <div className="bg-border-input milestone-offer-info-item referral-list-item">
                <div className="d-flex align-items-center g-10">
                  <p>Email:</p>
                  <span>hellomrjhon@gmail.com</span>
                </div>
              </div>
              <div className="bg-border-input milestone-offer-info-item referral-list-item">
                <div className="d-flex align-items-center g-10">
                  <p>Wallet:</p>
                  <span className="text-color-1CD691 clip-text">0xaB209014c663DC0c4c28c9d1A23c59Cd572BA5FD</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Statistics Cards */}
        <div className="row gy-4 mt-2">
          <div className="col-xxl-3 col-lg-6 col-md-6">
            <div className="card-1">
              <div className="user-balance-card d-flex align-items-center">
                <div className="balance-logo">
                  <Image src="/transaction-icon.png" alt="transactions" width={40} height={40} />
                </div>
                <div className="balance-info">
                  <p>Total Transaction</p>
                  <span>450</span>
                </div>
              </div>
            </div>
          </div>

          <div className="col-xxl-3 col-lg-6 col-md-6">
            <div className="card-1">
              <div className="user-balance-card d-flex align-items-center">
                <div className="balance-logo">
                  <Image src="/ecm-logo.jpg" alt="ECM" width={40} height={40} />
                </div>
                <div className="balance-info">
                  <p>Total ECM Bought</p>
                  <span>30,000</span>
                </div>
              </div>
            </div>
          </div>

          <div className="col-xxl-3 col-lg-6 col-md-6">
            <div className="card-1">
              <div className="user-balance-card d-flex align-items-center">
                <div className="balance-logo">
                  <Image src="/user-icon.png" alt="users" width={40} height={40} />
                </div>
                <div className="balance-info">
                  <p>Total Referral User</p>
                  <span>450</span>
                </div>
              </div>
            </div>
          </div>

          <div className="col-xxl-3 col-lg-6 col-md-6">
            <div className="card-1">
              <div className="user-balance-card d-flex align-items-center">
                <div className="balance-logo">
                  <Image src="/ecm-logo.jpg" alt="ECM" width={40} height={40} />
                </div>
                <div className="balance-info">
                  <p>Current ECM Bal.</p>
                  <span>10,000</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Transaction Table */}
      <TransactionTable transactions={mockTransactions} />
    </DashboardLayout>
  )
}
