import Image from "next/image"
import Link from "next/link"
import type { User } from "@/types/dashboard"

interface UserInfoCardProps {
  user: User
}

export default function UserInfoCard({ user }: UserInfoCardProps) {
  return (
    <div className="user-info-overview-box d-flex align-items-center justify-content-between flex-wrap mt-2 g-20">
      <div className="user-info-text">
        <div className="d-flex align-items-center g-5 mb-3">
          <span className="text-white">
            <b>Verified Status : </b>
          </span>
          <span className="verified-status d-flex align-items-center g-10">
            <i className="fa-solid fa-circle-check"></i> Level-{user.verificationLevel}
          </span>
        </div>
        <h6>Username : {user.username}</h6>
        <h6>
          Ethereum :<span className="text-content">{user.walletAddress}</span>
        </h6>
      </div>

      <div className="batch-item text-center status-box d-flex align-items-center g-20">
        <div className="w-100">
          <p>Achieved Batch</p>
          <ul className="mt-3 d-flex justify-content-center flex-row-reverse align-items-center">
            <li className="badge-item">
              <Image
                className="rounded-circle batch-logo-sm"
                src="/purchase-batch.jpg"
                alt="purchase"
                width={65}
                height={65}
              />
            </li>
            <li className="badge-item">
              <Image
                className="rounded-circle batch-logo-sm"
                src="/referral-batch.jpg"
                alt="referral"
                width={65}
                height={65}
              />
            </li>
            <li className="badge-item">
              <Image
                className="rounded-circle batch-logo-sm"
                src="/staking-batch.jpg"
                alt="staking"
                width={65}
                height={65}
              />
            </li>
            <li className="badge-item">
              <Image
                src="/exclusive-batch.jpg"
                alt="exclusive"
                className="rounded-circle batch-logo-sm"
                width={65}
                height={65}
              />
            </li>
            <li className="badge-count">5+</li>
          </ul>
          <div className="position-relative z-2">
            <Link href="/batch-levels" className="border-gradient btn3 mt-3">
              See Details
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
