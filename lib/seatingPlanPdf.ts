/**
 * SEATING PLAN PDF GENERATOR
 * Generates a PDF with 160 cinema seats layout
 */

import { jsPDF } from "jspdf";
import { Ticket } from "./PriorityQueueImplementation";

const TOTAL_SEATS = 160;
const ROWS = 10; // A to J
const SEATS_PER_ROW = 16;

export interface SeatInfo {
  row: string;
  number: number;
  seatId: string;
  occupied: boolean;
  ticketHolder?: string;
  ticketClass?: "Diamond" | "Platinum" | "Gold" | "Silver" | "Bronze";
}

/**
 * Generate a seating plan with 160 seats (10 rows × 16 seats)
 * Assigns seats to tickets based on priority queue order
 * @param tickets - Array of tickets from priority queue (already sorted by priority)
 * @returns Array of seat information
 */
export function generateSeatingPlan(tickets: Ticket[] = []): SeatInfo[] {
  const seats: SeatInfo[] = [];
  const rowLabels = "ABCDEFGHIJ".split("");

  // Generate all seats
  for (let row = 0; row < ROWS; row++) {
    for (let seat = 1; seat <= SEATS_PER_ROW; seat++) {
      seats.push({
        row: rowLabels[row],
        number: seat,
        seatId: `${rowLabels[row]}${seat}`,
        occupied: false,
      });
    }
  }

  // Assign seats to tickets based on priority queue order
  // Higher priority tickets get seats first (from front to back)
  tickets.forEach((ticket, index) => {
    if (index < TOTAL_SEATS) {
      seats[index].occupied = true;
      seats[index].ticketHolder = ticket.title;
      seats[index].ticketClass = ticket.ticketClass;
    }
  });

  return seats;
}

/**
 * Generate and download a PDF of the seating plan
 * @param movieName - Name of the movie
 * @param startTime - Movie start time
 * @param tickets - Array of tickets from priority queue
 */
export function downloadSeatingPlanPDF(
  movieName: string,
  startTime: string,
  tickets: Ticket[] = []
): void {
  const pdf = new jsPDF({
    orientation: "landscape",
    unit: "mm",
    format: "a4",
  });

  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();

  // Title - more compact
  pdf.setFontSize(18);
  pdf.setFont("helvetica", "bold");
  pdf.text("Cinema Seating Plan", pageWidth / 2, 8, { align: "center" });

  // Movie details - compact
  pdf.setFontSize(9);
  pdf.setFont("helvetica", "normal");
  pdf.text(`Movie: ${movieName}`, pageWidth / 2, 14, { align: "center" });
  pdf.text(
    `Show Time: ${new Date(startTime).toLocaleString()}`,
    pageWidth / 2,
    18.5,
    {
      align: "center",
    }
  );

  // Screen indicator - moved up
  pdf.setFontSize(11);
  pdf.setFont("helvetica", "bold");
  const screenY = 26;
  const screenWidth = 240;
  const screenX = (pageWidth - screenWidth) / 2;

  pdf.setFillColor(50, 50, 50);
  pdf.rect(screenX, screenY, screenWidth, 3, "F");
  pdf.text("SCREEN", pageWidth / 2, screenY - 2.5, { align: "center" });

  // Seating layout - stretched wider for better spacing
  const seats = generateSeatingPlan(tickets);
  const startX = 12;
  const startY = screenY + 10;
  const seatSize = 10; // Larger for better visibility
  const seatGap = 4; // Wider gaps for names
  const aisleGap = 16; // Wider aisle
  const nameGap = 4.5; // More space for names

  const rowLabels = "ABCDEFGHIJ".split("");

  // Draw seats
  pdf.setFontSize(8);
  const rowSpacing = seatSize + seatGap + nameGap; // Add extra space for names

  for (let row = 0; row < ROWS; row++) {
    // Add new page after row I (row index 8)
    if (row === 9) {
      pdf.addPage();

      // Repeat screen indicator on new page
      pdf.setFontSize(11);
      pdf.setFont("helvetica", "bold");
      const newPageScreenY = 10;
      pdf.setFillColor(50, 50, 50);
      pdf.rect(screenX, newPageScreenY, screenWidth, 3, "F");
      pdf.text("SCREEN", pageWidth / 2, newPageScreenY - 2.5, {
        align: "center",
      });
    }

    // Calculate Y position - reset for new page
    const currentY =
      row === 9
        ? 20 // Start position on new page
        : startY + row * rowSpacing;

    // Row label
    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(9);
    pdf.text(rowLabels[row], startX - 8, currentY + seatSize / 2 + 1.5);

    for (let seat = 0; seat < SEATS_PER_ROW; seat++) {
      const seatIndex = row * SEATS_PER_ROW + seat;
      const seatInfo = seats[seatIndex];

      // Add aisle gap in the middle (after 8th seat)
      const aisleOffset = seat >= 8 ? aisleGap : 0;

      const x = startX + seat * (seatSize + seatGap) + aisleOffset;
      const y = currentY;

      // Draw seat with border - color by ticket class
      if (seatInfo.occupied) {
        // Color based on ticket class
        switch (seatInfo.ticketClass) {
          case "Diamond":
            pdf.setFillColor(185, 242, 255); // Light blue/cyan
            break;
          case "Platinum":
            pdf.setFillColor(192, 192, 192); // Silver/gray
            break;
          case "Gold":
            pdf.setFillColor(255, 215, 0); // Gold
            break;
          case "Silver":
            pdf.setFillColor(220, 220, 220); // Light silver
            break;
          case "Bronze":
            pdf.setFillColor(205, 127, 50); // Bronze
            break;
          default:
            pdf.setFillColor(220, 53, 69); // Red fallback
        }
      } else {
        pdf.setFillColor(40, 167, 69); // Green for available
      }
      pdf.rect(x, y, seatSize, seatSize, "F");

      // Add subtle border
      pdf.setDrawColor(100, 100, 100);
      pdf.setLineWidth(0.3);
      pdf.rect(x, y, seatSize, seatSize, "S");

      // Seat number
      pdf.setFont("helvetica", "bold");
      pdf.setFontSize(8);
      pdf.setTextColor(0, 0, 0); // Black for better contrast
      pdf.text(String(seat + 1), x + seatSize / 2, y + seatSize / 2 + 2, {
        align: "center",
      });

      // Show ticket holder name below occupied seats
      if (seatInfo.occupied && seatInfo.ticketHolder) {
        pdf.setFontSize(5.5);
        pdf.setFont("helvetica", "normal");
        pdf.setTextColor(30, 30, 30);
        const name =
          seatInfo.ticketHolder.length > 16
            ? seatInfo.ticketHolder.substring(0, 14) + ".."
            : seatInfo.ticketHolder;
        pdf.text(name, x + seatSize / 2, y + seatSize + 3.5, {
          align: "center",
        });
      }

      pdf.setTextColor(0, 0, 0);
    }
  }

  // Determine which page to place legend on
  // If row J (index 9) is on page 2, put legend on page 2
  const legendOnPage2 = true; // Row J is always on page 2 now

  // Legend - show all ticket classes
  const legendY = legendOnPage2
    ? 20 + rowSpacing + 5 // Position after row J on page 2
    : startY + ROWS * rowSpacing + 5; // Original position if all on page 1

  const legendX = startX + 5;

  pdf.setFontSize(9);
  pdf.setFont("helvetica", "bold");
  pdf.text("Legend:", legendX, legendY);

  // Available seat
  pdf.setFont("helvetica", "normal");
  pdf.setFontSize(7);
  pdf.setFillColor(40, 167, 69);
  pdf.rect(legendX + 18, legendY - 3.5, 7, 7, "F");
  pdf.setDrawColor(100, 100, 100);
  pdf.setLineWidth(0.2);
  pdf.rect(legendX + 18, legendY - 3.5, 7, 7, "S");
  pdf.text("Available", legendX + 27, legendY + 1);

  // Diamond
  pdf.setFillColor(185, 242, 255);
  pdf.rect(legendX + 60, legendY - 3.5, 7, 7, "F");
  pdf.rect(legendX + 60, legendY - 3.5, 7, 7, "S");
  pdf.text("💎 Diamond", legendX + 69, legendY + 1);

  // Platinum
  pdf.setFillColor(192, 192, 192);
  pdf.rect(legendX + 110, legendY - 3.5, 7, 7, "F");
  pdf.rect(legendX + 110, legendY - 3.5, 7, 7, "S");
  pdf.text("⭐ Platinum", legendX + 119, legendY + 1);

  // Gold
  pdf.setFillColor(255, 215, 0);
  pdf.rect(legendX + 162, legendY - 3.5, 7, 7, "F");
  pdf.rect(legendX + 162, legendY - 3.5, 7, 7, "S");
  pdf.text("🥇 Gold", legendX + 171, legendY + 1);

  // Silver
  pdf.setFillColor(220, 220, 220);
  pdf.rect(legendX + 202, legendY - 3.5, 7, 7, "F");
  pdf.rect(legendX + 202, legendY - 3.5, 7, 7, "S");
  pdf.text("🥈 Silver", legendX + 211, legendY + 1);

  // Bronze
  pdf.setFillColor(205, 127, 50);
  pdf.rect(legendX + 244, legendY - 3.5, 7, 7, "F");
  pdf.rect(legendX + 244, legendY - 3.5, 7, 7, "S");
  pdf.text("🥉 Bronze", legendX + 253, legendY + 1);

  // Total seats info - single line
  const occupiedCount = seats.filter((s) => s.occupied).length;
  const availableCount = TOTAL_SEATS - occupiedCount;

  pdf.setFont("helvetica", "normal");
  pdf.setFontSize(8);
  const statsY = legendY + 9;
  pdf.text(
    `Total: ${TOTAL_SEATS}  |  Occupied: ${occupiedCount}  |  Available: ${availableCount}`,
    legendX,
    statsY
  );

  // Footer - closer to content (on current page)
  pdf.setFontSize(7);
  pdf.setTextColor(100, 100, 100);
  const currentPage = pdf.getCurrentPageInfo().pageNumber;
  pdf.text(
    `Generated on ${new Date().toLocaleString()} - Page ${currentPage}`,
    pageWidth / 2,
    pageHeight - 5,
    { align: "center" }
  );

  // Download the PDF
  const fileName = `seating-plan-${movieName.replace(
    /\s+/g,
    "-"
  )}-${Date.now()}.pdf`;
  pdf.save(fileName);
}
