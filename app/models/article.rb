
class Article < ApplicationRecord
  has_many :article_categories
  has_many :categories, through: :article_categories
  belongs_to :user

  after_create_commit :broadcast_new_article

  def as_json(options = {})
    # exclude :updated_at from article, exclude :created_at and :updated_at from categories
    super.merge(category_names: category_names).except("updated_at")
  end

  def category_names
    categories.pluck(:name)
  end

  private

  def broadcast_new_article
    Rails.logger.debug "[ActionCable] Broadcasting new article: \\#{as_json}"
    ActionCable.server.broadcast("notifications", { type: "article_created", article: as_json })
  end
end

