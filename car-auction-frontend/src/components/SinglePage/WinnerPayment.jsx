"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Circle, Loader2 } from "lucide-react";

// Shipping step tracker
function ShippingTracker({ status }) {
  const steps = ["Ready For Shipping", "In Transit", "Delivered"];
  const stepIndex =
    status === "paid" ? 0 : status === "shipped" ? 1 : status === "delivered" ? 2 : -1;

  return (
    <div className="flex items-center gap-2 mt-3">
      {steps.map((step, i) => {
        const done = i <= stepIndex;
        const isLast = i === steps.length - 1;
        return (
          <div key={step} className="flex items-center gap-1 flex-1 last:flex-none">
            <div className="flex flex-col items-center">
              {done ? (
                <CheckCircle2 className="w-5 h-5 text-green-500" />
              ) : (
                <Circle className="w-5 h-5 text-gray-300" />
              )}
              <span className="text-[10px] text-gray-500 mt-1 whitespace-nowrap">{step}</span>
            </div>
            {!isLast && (
              <div
                className={`h-[2px] flex-1 mb-4 ${i < stepIndex ? "bg-green-500" : "bg-gray-200"}`}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}

// Summary row shown in all states
function AuctionSummaryRow({ winningDate, endTime, winningBid, lotNo }) {
  return (
    <div className="bg-[#EEF0F8] rounded-lg p-4 flex flex-wrap gap-6 text-sm">
      <div>
        <p className="font-semibold text-gray-800">
          {winningDate
            ? new Date(winningDate).toLocaleDateString("en-GB")
            : "—"}
        </p>
        <p className="text-gray-500 text-xs">Winning Date</p>
      </div>
      <div>
        <p className="font-semibold text-gray-800">
          {endTime ? new Date(endTime).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) : "—"}
        </p>
        <p className="text-gray-500 text-xs">End Time</p>
      </div>
      <div>
        <p className="font-semibold text-green-600">${winningBid?.toLocaleString()}</p>
        <p className="text-gray-500 text-xs">Winning Bid</p>
      </div>
      <div>
        <p className="font-semibold text-gray-800">{lotNo ?? "N/A"}</p>
        <p className="text-gray-500 text-xs">Lot No.</p>
      </div>
    </div>
  );
}

export default function WinnerPayment({ auction, paymentStatus = "pending" }) {
  const [loading, setLoading] = useState(false);
  const [currentStatus, setCurrentStatus] = useState(paymentStatus);

  const winningBid = auction.currentBid;
  const lotNo = auction.car?.vin;
  const endTime = auction.endTime;

  const handlePayment = async () => {
    setLoading(true);
    // TODO: integrate real payment gateway here
    await new Promise((r) => setTimeout(r, 1500));
    setCurrentStatus("paid");
    setLoading(false);
  };

  // Auction ended but no winner (bidding ended with no bids)
  if (auction.status === "Sold Out" && !auction.bidders?.length) {
    return (
      <div className="space-y-3">
        <AuctionSummaryRow winningDate={endTime} endTime={endTime} winningBid={0} lotNo={lotNo} />
        <p className="text-red-500 font-semibold text-center py-4">Bidding has ended</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <AuctionSummaryRow
        winningDate={endTime}
        endTime={endTime}
        winningBid={winningBid}
        lotNo={lotNo}
      />

      {currentStatus === "pending" && (
        <Card className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-red-500 text-sm font-medium">
              Note: Please make your payment in next 6 Days
            </p>
            <p className="text-yellow-500 font-bold mt-1">${winningBid?.toLocaleString()}</p>
            <p className="text-gray-500 text-xs">Pending Amount</p>
          </div>
          <Button
            className="bg-white border border-gray-300 text-[#2E3D83] font-bold hover:bg-gray-50 min-w-[160px]"
            onClick={handlePayment}
            disabled={loading}
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : null}
            Make Payments
          </Button>
        </Card>
      )}

      {currentStatus !== "pending" && (
        <Card className="p-4">
          <div className="flex flex-wrap gap-6 text-sm mb-2">
            <div>
              <p className="font-semibold text-gray-800">
                {new Date().toLocaleDateString("en-GB")}
              </p>
              <p className="text-gray-500 text-xs">Payment Date</p>
            </div>
            <div>
              <p className="font-semibold text-gray-800">
                {new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toLocaleDateString("en-GB")}
              </p>
              <p className="text-gray-500 text-xs">
                {currentStatus === "delivered" ? "Vehicle Delivered" : "Expected Delivery Date"}
              </p>
            </div>
          </div>
          <ShippingTracker status={currentStatus} />
        </Card>
      )}
    </div>
  );
}
