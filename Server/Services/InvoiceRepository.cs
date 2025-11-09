using Server.Dtos;
using Server.Models;

namespace Server.Services;

public interface IInvoiceRepository
{
    IEnumerable<Invoice> GetAll();
    Invoice Add(InvoiceCreateDto dto);
}

public class InvoiceRepository : IInvoiceRepository
{
    private readonly List<Invoice> _invoices = new();

    public InvoiceRepository()
    {
        // seed a few
        _invoices.Add(new Invoice
        {
            MerchantId = "M-1001",
            MerchantName = "Demo Mart",
            IssueDate = DateTime.UtcNow.AddDays(-5).ToString("yyyy-MM-dd"),
            DueDate = DateTime.UtcNow.AddDays(5).ToString("yyyy-MM-dd"),
            Status = InvoiceStatus.Pending,
            VatRate = 17,
            LineItems = new List<LineItem>
            {
                new LineItem{ Description = "Service A", Quantity = 2, UnitPrice = "120.00", VatRate = 17 },
                new LineItem{ Description = "Service B", Quantity = 1, UnitPrice = "200.00", VatRate = 17 }
            }
        });
        _invoices.Add(new Invoice
        {
            MerchantId = "M-1002",
            MerchantName = "Shop Co",
            IssueDate = DateTime.UtcNow.AddDays(-10).ToString("yyyy-MM-dd"),
            DueDate = DateTime.UtcNow.AddDays(-2).ToString("yyyy-MM-dd"),
            Status = InvoiceStatus.Paid,
            VatRate = 17,
            LineItems = new List<LineItem>
            {
                new LineItem{ Description = "Item X", Quantity = 3, UnitPrice = "50.00", VatRate = 17 }
            }
        });
    }

    public IEnumerable<Invoice> GetAll() => _invoices.OrderByDescending(i => i.IssueDate);

    public Invoice Add(InvoiceCreateDto dto)
    {
        var inv = new Invoice
        {
            Id = Guid.NewGuid(),
            MerchantId = dto.MerchantId,
            MerchantName = dto.MerchantName,
            IssueDate = dto.IssueDate,
            DueDate = dto.DueDate,
            Status = dto.Status,
            VatRate = dto.VatRate,
            LineItems = dto.LineItems.Select(li => new LineItem
            {
                Id = Guid.NewGuid(),
                Description = li.Description,
                Quantity = li.Quantity,
                UnitPrice = li.UnitPrice,
                VatRate = li.VatRate
            }).ToList()
        };
        _invoices.Insert(0, inv);
        return inv;
    }
}


