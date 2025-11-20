class Category < ApplicationRecord
  has_many :article_categories
  has_many :articles, through: :article_categories

  after_create_commit :broadcast_new_category

  def as_json(options = {})
    # exclude :created_at and :updated_at from category
    super(options.merge(except: [:created_at, :updated_at]))
  end

  private

  def broadcast_new_category
    Rails.logger.debug "broadcast_new_category FIRED"
    Rails.logger.debug "[ActionCable] Broadcasting new category: #{as_json}"
    ActionCable.server.broadcast("notifications", { type: "category_created", category: as_json })
  end
end
