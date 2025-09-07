using AngularApp.Server.Data;
using AngularApp.Server.Model;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace AngularApp.Server.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ProveedorController : ControllerBase
    {
        private readonly ServerDbContext _context;

        public ProveedorController(ServerDbContext context)
        {
            _context = context;
        }

        // GET: api/Proveedor
        [HttpGet]
        public async Task<ActionResult<IEnumerable<ProveedorModel>>> GetProveedor()
        {
            return await _context.Proveedor.ToListAsync();
        }

        // GET: api/Proveedor/5
        [HttpGet("{id}")]
        public async Task<ActionResult<ProveedorModel>> GetProveedorModel(int id)
        {
            var proveedorModel = await _context.Proveedor.FindAsync(id);

            if (proveedorModel == null)
            {
                return NotFound();
            }

            return proveedorModel;
        }

        // PUT: api/Proveedor/5
        // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
        [HttpPut("{id}")]
        public async Task<IActionResult> PutProveedorModel(int id, ProveedorModel proveedorModel)
        {
            if (id != proveedorModel.Id)
            {
                return BadRequest(); //500
            }

            _context.Entry(proveedorModel).State = EntityState.Modified;

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!ProveedorModelExists(id))
                {
                    return NotFound(); //404
                }
                else
                {
                    throw; // 500
                }
            }

            return Ok(proveedorModel);  //200
        }

        // POST: api/Proveedor
        // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
        [HttpPost]
        public async Task<ActionResult<ProveedorModel>> PostProveedorModel(ProveedorModel proveedorModel)
        {
            _context.Proveedor.Add(proveedorModel);
            await _context.SaveChangesAsync();

            return CreatedAtAction("GetProveedorModel", new { id = proveedorModel.Id }, proveedorModel);
        }

        // DELETE: api/Proveedor/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteProveedorModel(int id)
        {
            var proveedorModel = await _context.Proveedor.FindAsync(id);
            if (proveedorModel == null)
            {
                return NotFound();
            }

            _context.Proveedor.Remove(proveedorModel);
            await _context.SaveChangesAsync();

            return Ok(id);
        }

        private bool ProveedorModelExists(int id)
        {
            return _context.Proveedor.Any(e => e.Id == id);
        }
    }
}
