using AngularApp.Server.Data;
using AngularApp.Server.Model;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace AngularApp.Server.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class SucursalController : ControllerBase
    {
        private readonly ServerDbContext _context;

        public SucursalController(ServerDbContext context)
        {
            _context = context;
        }

        // GET: api/Sucursal
        [HttpGet]
        public async Task<ActionResult<IEnumerable<SucursalModel>>> GetProveedor()
        {
            return await _context.Sucursal.ToListAsync();
        }

        // GET: api/Proveedor/5
        [HttpGet("{id}")]
        public async Task<ActionResult<SucursalModel>> GetSucursalModel(int id)
        {
            var sucursalModel = await _context.Sucursal.FindAsync(id);

            if (sucursalModel == null)
            {
                return NotFound();
            }

            return sucursalModel;
        }

        // PUT: api/Proveedor/5
        // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
        [HttpPut("{id}")]
        public async Task<IActionResult> PutSucursalModelModel(int id, SucursalModel sucursalModel)
        {
            if (id != sucursalModel.Id)
            {
                return BadRequest(); //500
            }

            _context.Entry(sucursalModel).State = EntityState.Modified;

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!SucursalModelExists(id))
                {
                    return NotFound(); //404
                }
                else
                {
                    throw; // 500
                }
            }

            return Ok(sucursalModel);  //200
        }

        // POST: 
        // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
        [HttpPost]
        public async Task<ActionResult<SucursalModel>> PostSucursalModel(SucursalModel sucursalModel)
        {
            _context.Sucursal.Add(sucursalModel);
            await _context.SaveChangesAsync();

            return CreatedAtAction("GetSucursalModel", new { id = sucursalModel.Id }, sucursalModel);
        }

        // DELETE: api/Sucursal/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteSucursalModel(int id)
        {
            var sucursalModel = await _context.Sucursal.FindAsync(id);
            if (sucursalModel == null)
            {
                return NotFound();
            }

            _context.Sucursal.Remove(sucursalModel);
            await _context.SaveChangesAsync();

            return Ok(id);
        }

        private bool SucursalModelExists(int id)
        {
            return _context.Sucursal.Any(e => e.Id == id);
        }
    }
}