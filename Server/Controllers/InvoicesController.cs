using Microsoft.AspNetCore.Mvc;
using Server.Dtos;
using Server.Models;
using Server.Services;

namespace Server.Controllers;

[ApiController]
[Route("api/[controller]")]
public class InvoicesController(IInvoiceRepository repo) : ControllerBase
{
    [HttpGet]
    public ActionResult<IEnumerable<Invoice>> GetAll()
    {
        return Ok(repo.GetAll());
    }

    [HttpPost]
    public ActionResult<Invoice> Create([FromBody] InvoiceCreateDto dto)
    {
        if (!ModelState.IsValid) return ValidationProblem(ModelState);
        var created = repo.Add(dto);
        return CreatedAtAction(nameof(GetAll), new { id = created.Id }, created);
    }
}


