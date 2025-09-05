import Link from "next/link"
import type { Transaction } from "@/types/dashboard"

interface TransactionTableProps {
  transactions: Transaction[]
}

export default function TransactionTable({ transactions }: TransactionTableProps) {
  return (
    <div className="dashboard-box mt30">
      <div className="table-header-area d-flex align-items-center justify-content-between">
        <div className="table-heading">
          <h5>Referral User List</h5>
        </div>
        <div className="d-flex align-items-center g-10 flex-wrap">
          <div className="search-box-area">
            <form>
              <div className="input bg-border-input position-relative">
                <div className="search-icon">
                  <i className="search-icon fas fa-search"></i>
                </div>
                <input type="text" className="form-control" placeholder="Search here..." />
              </div>
            </form>
          </div>
          <Link href="/user-transactions-details" className="gradient-btn">
            See Transactions
            <span className="icon-rotate">
              <i className="fas fa-arrow-right"></i>
            </span>
          </Link>
        </div>
      </div>

      <div className="common-table mt30">
        <table className="custom-table custom-table-lg">
          <thead>
            <tr>
              <th>SL</th>
              <th>Reg. Date</th>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>UU ID</th>
              <th>Total Referral</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((transaction, index) => (
              <tr key={transaction.id}>
                <td data-label="SL">{String(index + 1).padStart(2, "0")}</td>
                <td data-label="Reg. Date">{transaction.date}</td>
                <td data-label="Name">{transaction.name}</td>
                <td data-label="Email">{transaction.email}</td>
                <td data-label="Phone">{transaction.phone}</td>
                <td data-label="UU ID">{transaction.uuId}</td>
                <td data-label="Total Referral">{transaction.totalReferral}</td>
                <td data-label="Status">
                  <span className={`badge ${transaction.status === "Active" ? "active-status" : "deactivate-status"}`}>
                    {transaction.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Pagination */}
        <div className="pagination mt50">
          <ul className="d-flex align-items-center w-100">
            <li>
              <Link href="#" className="btn1 primary-btn subscribe-btn opacity-low">
                Previous
              </Link>
            </li>
            <li>
              <ul className="d-flex align-items-center pagination-inner">
                <li>
                  <Link href="#">1</Link>
                </li>
                <li>
                  <Link href="#" className="active">
                    2
                  </Link>
                </li>
                <li>
                  <Link href="#">3</Link>
                </li>
                <li>
                  <Link href="#">...</Link>
                </li>
                <li>
                  <Link href="#">10</Link>
                </li>
              </ul>
            </li>
            <li>
              <Link href="#" className="btn1 primary-btn subscribe-btn">
                Next
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}
