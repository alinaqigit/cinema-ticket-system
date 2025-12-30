/**
 * PRIORITY QUEUE IMPLEMENTATION - Cinema Ticket Management System
 * Author: Cinema Ticket System Team | Date: December 29, 2025
 *
 * Purpose: Manage ticket requests with priority-based ordering.
 * High-priority customers (Diamond, Platinum) are served first.
 * FIFO order is maintained within same priority levels.
 */

// ========================================
// TYPE DEFINITIONS
// ========================================

/** Customer class levels for ticket priority */
export type TicketClass = "Diamond" | "Platinum" | "Gold" | "Silver" | "Bronze";

/** Priority mapping: Diamond (5) > Platinum (4) > Gold (3) > Silver (2) > Bronze (1) */
const CLASS_PRIORITY: Record<TicketClass, number> = {
  Diamond: 5,
  Platinum: 4,
  Gold: 3,
  Silver: 2,
  Bronze: 1,
};

/** Ticket structure in the system */
export type Ticket = {
  id: string;
  title: string;
  description?: string;
  ticketClass: TicketClass;
  createdAt: string;
  centerId?: string;
};

// ========================================
// PRIORITY QUEUE CLASS
// ========================================

/**
 * Priority Queue for ticket management
 * - Automatically sorts by priority class
 * - FIFO order within same priority
 * - O(n log n) insertion, O(1) retrieval
 */
export default class PriorityQueue {
  private items: Ticket[] = [];

  push(ticket: Ticket): void {
    this.items.push(ticket);
    this.items.sort((a, b) => {
      const priorityDiff =
        CLASS_PRIORITY[b.ticketClass] - CLASS_PRIORITY[a.ticketClass];
      if (priorityDiff !== 0) return priorityDiff;
      return a.createdAt.localeCompare(b.createdAt); // FIFO for same priority
    });
  }

  pop(): Ticket | undefined {
    return this.items.shift();
  }

  peek(): Ticket | undefined {
    return this.items[0];
  }

  toArray(): Ticket[] {
    return [...this.items];
  }

  clear(): void {
    this.items = [];
  }

  size(): number {
    return this.items.length;
  }

  isEmpty(): boolean {
    return this.items.length === 0;
  }

  getTicketsByClass(ticketClass: TicketClass): Ticket[] {
    return this.items.filter((ticket) => ticket.ticketClass === ticketClass);
  }

  getTicketsByCenter(centerId: string): Ticket[] {
    return this.items.filter((ticket) => ticket.centerId === centerId);
  }

  removeById(ticketId: string): boolean {
    const initialLength = this.items.length;
    this.items = this.items.filter((ticket) => ticket.id !== ticketId);
    return this.items.length < initialLength;
  }

  getStatistics(): {
    total: number;
    isEmpty: boolean;
    byClass: Record<TicketClass, number>;
  } {
    const stats = {
      total: this.items.length,
      isEmpty: this.items.length === 0,
      byClass: {
        Diamond: 0,
        Platinum: 0,
        Gold: 0,
        Silver: 0,
        Bronze: 0,
      } as Record<TicketClass, number>,
    };

    this.items.forEach((ticket) => {
      stats.byClass[ticket.ticketClass]++;
    });

    return stats;
  }
}

// ========================================
// COMPLEXITY ANALYSIS
// ========================================

/**
 * Operation       | Time       | Space
 * ----------------|------------|-------
 * push()          | O(n log n) | O(1)
 * pop()           | O(1)       | O(1)
 * peek()          | O(1)       | O(1)
 * toArray()       | O(n)       | O(n)
 * clear()         | O(1)       | O(1)
 * size()          | O(1)       | O(1)
 * isEmpty()       | O(1)       | O(1)
 * getByClass()    | O(n)       | O(k)
 * getByCenter()   | O(n)       | O(k)
 * removeById()    | O(n)       | O(1)
 * getStatistics() | O(n)       | O(1)
 *
 * Note: For better performance, a heap-based implementation
 * would reduce push() to O(log n)
 */
