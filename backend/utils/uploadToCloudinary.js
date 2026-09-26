import cloudinary from '../config/cloudinary.js'

export const uploadToCloudinary = (buffer, folder = 'chichi-collections/products') =>
  new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { folder, resource_type: 'image' },
      (error, result) => (error ? reject(error) : resolve(result))
    )
    stream.end(buffer)
  })

export const deleteFromCloudinary = (publicId) =>
  cloudinary.uploader.destroy(publicId)