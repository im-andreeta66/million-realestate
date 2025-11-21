using Million.RealEstate.Api.Domain;
using Million.RealEstate.Api.Dtos;

namespace Million.RealEstate.Api.Mappers
{
    public static class PropertyTraceMapper
    {
        public static PropertyTraceDto ToDto(PropertyTrace entity)
        {
            return new PropertyTraceDto
            {
                IdPropertyTrace = entity.IdPropertyTrace,
                DateSale = entity.DateSale,
                Name = entity.Name,
                Value = entity.Value,
                Tax = entity.Tax,
                IdProperty = entity.IdProperty
            };
        }
    }
}
