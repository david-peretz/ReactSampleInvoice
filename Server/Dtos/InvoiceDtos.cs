using Server.Models;

namespace Server.Dtos;

public class LineItemCreateDto
{
    public string Description { get; set; } = string.Empty;
    public int Quantity { get; set; }
    public string UnitPrice { get; set; } = "0.00";
    public int VatRate { get; set; }
}

public class InvoiceCreateDto
{
    public string MerchantId { get; set; } = string.Empty;
    public string MerchantName { get; set; } = string.Empty;
    public string IssueDate { get; set; } = string.Empty; // ISO yyyy-MM-dd
    public string DueDate { get; set; } = string.Empty; // ISO yyyy-MM-dd
    public InvoiceStatus Status { get; set; } = InvoiceStatus.Pending;
    public int VatRate { get; set; } = 17;
    public List<LineItemCreateDto> LineItems { get; set; } = new();
}


