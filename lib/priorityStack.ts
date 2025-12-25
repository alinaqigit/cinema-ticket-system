export type TicketClass = "Diamond" | "Platinum" | "Gold" | "Silver" | "Bronze";

const CLASS_PRIORITY: Record<TicketClass, number> = {
  Diamond: 5,
  Platinum: 4,
  Gold: 3,
  Silver: 2,
  Bronze: 1,
};

export type Ticket = {
  id: string;
  title: string;
  description?: string;
  ticketClass: TicketClass;
  createdAt: string;
  centerId?: string;
};

export default class PriorityStack {
  private items: Ticket[] = [];

  push(ticket: Ticket) {
    this.items.push(ticket);
    // keep items sorted by class priority desc, then FIFO (by createdAt)
    this.items.sort((a, b) => {
      const priorityDiff =
        CLASS_PRIORITY[b.ticketClass] - CLASS_PRIORITY[a.ticketClass];
      if (priorityDiff !== 0) return priorityDiff;
      return a.createdAt.localeCompare(b.createdAt);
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

  clear() {
    this.items = [];
  }
}
