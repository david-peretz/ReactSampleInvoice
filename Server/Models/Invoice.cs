namespace Server.Models;

public enum InvoiceStatus { Pending, Paid, Canceled }

public class LineItem
{
    public Guid Id { get; set; } = Guid.NewGuid();
    public string Description { get; set; } = string.Empty;
    public int Quantity { get; set; }
    public string UnitPrice { get; set; } = "0.00"; // string to avoid float drift
    public int VatRate { get; set; } // 0-100
}

public class Invoice
{
    public Guid Id { get; set; } = Guid.NewGuid();
    public string MerchantId { get; set; } = string.Empty;
    public string MerchantName { get; set; } = string.Empty;
    public string IssueDate { get; set; } = DateTime.UtcNow.ToString("yyyy-MM-dd");
    public string DueDate { get; set; } = DateTime.UtcNow.ToString("yyyy-MM-dd");
    public InvoiceStatus Status { get; set; } = InvoiceStatus.Pending;
    public int VatRate { get; set; } = 17;
    public List<LineItem> LineItems { get; set; } = new();
}


